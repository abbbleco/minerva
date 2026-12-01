/**
 * WhatsApp Bots — dashboard plugin tab.
 *
 * Plain IIFE, no build step. Uses window.__HERMES_PLUGIN_SDK__ for React, fetchJSON
 * (auth-aware) and the shared Button/Badge primitives. Backend lives at
 * /api/plugins/whatsapp_bots/ (see plugin_api.py).
 */
(function () {
  "use strict";

  var SDK = window.__HERMES_PLUGIN_SDK__;
  if (!SDK) return;

  var React = SDK.React;
  var h = React.createElement;
  var hooks = SDK.hooks || {};
  var useState = hooks.useState;
  var useEffect = hooks.useEffect;
  var useCallback = hooks.useCallback;

  var Button = (SDK.components && SDK.components.Button) || function (props) {
    var copy = Object.assign({}, props);
    delete copy.variant;
    delete copy.size;
    return h("button", copy, props.children);
  };
  var Badge = (SDK.components && SDK.components.Badge) || function (props) {
    return h("span", props, props.children);
  };

  var fetchJSON = SDK.fetchJSON;
  var API = "/api/plugins/whatsapp_bots";

  function req(path, options) {
    var opts = Object.assign({}, options || {});
    if (opts.body && typeof opts.body !== "string") {
      opts.headers = Object.assign({ "Content-Type": "application/json" }, opts.headers || {});
      opts.body = JSON.stringify(opts.body);
    }
    return fetchJSON(API + path, opts);
  }

  function errorText(error) {
    var message = error && error.message ? String(error.message) : String(error);
    var split = message.indexOf(": ");
    var body = split > -1 ? message.slice(split + 2) : message;
    try {
      var parsed = JSON.parse(body);
      if (parsed && parsed.detail) {
        return typeof parsed.detail === "string" ? parsed.detail : JSON.stringify(parsed.detail);
      }
    } catch (_ignored) {}
    return body || message;
  }

  function fmtTime(seconds) {
    if (!seconds) return "";
    try { return new Date(seconds * 1000).toLocaleString(); } catch (_e) { return ""; }
  }

  function statusTone(status) {
    if (status === "active") return "#10b981";
    if (status === "restricted" || status === "disabled" || status === "error") return "#ef4444";
    if (status === "paused") return "#f59e0b";
    return "#888";
  }

  // ------------------------------------------------------------------ modals

  function Modal(props) {
    return h("div", { className: "wa-modal-backdrop", onMouseDown: function (e) {
      if (e.target === e.currentTarget) props.onClose();
    } },
      h("div", { className: "wa-modal" },
        h("h3", null, props.title),
        props.hint ? h("p", { className: "wa-hint" }, props.hint) : null,
        props.error ? h("div", { className: "wa-error" }, props.error) : null,
        props.children,
        h("div", { className: "wa-modal-actions" },
          h(Button, { variant: "outline", onClick: props.onClose, disabled: props.busy }, "Cancel"),
          h(Button, { onClick: props.onSubmit, disabled: props.busy }, props.busy ? "Working…" : props.submitLabel)
        )
      )
    );
  }

  function Field(props) {
    return h("label", { className: "wa-field" },
      h("span", null, props.label),
      props.children
    );
  }

  function loadFacebookSdk() {
    if (window.FB) return Promise.resolve(window.FB);
    return new Promise(function (resolve, reject) {
      var existing = document.getElementById("facebook-jssdk");
      window.fbAsyncInit = function () { resolve(window.FB); };
      if (existing) return;
      var script = document.createElement("script");
      script.id = "facebook-jssdk";
      script.async = true;
      script.defer = true;
      script.src = "https://connect.facebook.net/en_US/sdk.js";
      script.onerror = function () {
        reject(new Error("Could not load the Meta JavaScript SDK (blocked by the browser or network)."));
      };
      document.body.appendChild(script);
    });
  }

  function SignupModal(props) {
    var [name, setName] = useState("WhatsApp bot");
    var [business, setBusiness] = useState("");
    var [pin, setPin] = useState("");
    var [region, setRegion] = useState("");
    var [busy, setBusy] = useState(false);
    var [error, setError] = useState("");
    var [sdkReady, setSdkReady] = useState(false);

    var regions = (props.config && props.config.data_regions) || [];
    var pinOk = /^\d{6}$/.test(pin);

    useEffect(function () {
      var cancelled = false;
      loadFacebookSdk().then(function () { if (!cancelled) setSdkReady(true); })
        .catch(function (e) { if (!cancelled) setError(errorText(e)); });
      return function () { cancelled = true; };
    }, []);

    function submit() {
      if (props.config && props.config.billing_ready === false) {
        setError(
          "Billing is not configured on the portal (WHATSAPP_CREDIT_LINE_ID / " +
          "WHATSAPP_SYSTEM_TOKEN). Onboarding is blocked until the Solution Partner " +
          "credit line is set up there — without it Meta stops delivering service messages " +
          "after the 1,000/month free tier."
        );
        return;
      }
      if (!pinOk) {
        setError("Enter a 6-digit PIN. Meta requires one to register a new number; for WhatsApp Business app coexistence it is ignored.");
        return;
      }
      setBusy(true);
      setError("");
      var session = null;
      var info = { event: "", waba_id: "", waba_ids: [], phone_number_id: "", business_id: "" };
      var finished = false;
      var cancelledAt = "";
      var metaError = "";

      function onMessage(event) {
        var origin = String(event.origin || "");
        if (origin.indexOf("facebook.com") === -1) return;
        try {
          var data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
          if (!data || data.type !== "WA_EMBEDDED_SIGNUP") return;
          var payload = data.data || {};
          if (data.event === "CANCEL") {
            cancelledAt = payload.current_step || "";
            return;
          }
          if (data.event === "ERROR") {
            metaError = (payload.error_message || "Meta reported an error") +
              (payload.error_code ? " (code " + payload.error_code + ")" : "");
            return;
          }
          finished = true;
          info.event = data.event || "";
          info.waba_id = payload.waba_id || "";
          info.waba_ids = payload.waba_ids || [];
          info.phone_number_id = payload.phone_number_id || "";
          info.business_id = payload.business_id || "";
        } catch (_ignored) {}
      }

      req("/onboarding/session", { method: "POST", body: { agency_id: "" } })
        .then(function (response) {
          session = response;
          if (!response.signup_ready) {
            throw new Error(
              "Embedded Signup is not configured on this instance. Set META_APP_ID and META_CONFIG_ID, then reload."
            );
          }
          return loadFacebookSdk();
        })
        .then(function (FB) {
          window.FB.init({
            appId: session.app_id,
            autoLogAppEvents: true,
            xfbml: false,
            version: session.graph_version
          });
          window.addEventListener("message", onMessage);
          return new Promise(function (resolve) {
            window.FB.login(function (authResponse) {
              resolve(authResponse && authResponse.authResponse ? authResponse.authResponse : null);
            }, {
              config_id: session.config_id,
              response_type: "code",
              override_default_response_type: true,
              extras: { setup: {} }
            });
          });
        })
        .then(function (auth) {
          return new Promise(function (resolve) { setTimeout(function () { resolve(auth); }, 600); });
        })
        .then(function (auth) {
          if (metaError) throw new Error(metaError);
          if (!auth || !auth.code) {
            if (!finished) {
              throw new Error(cancelledAt
                ? "Signup was cancelled at " + cancelledAt + ". Nothing was changed."
                : "Signup was closed before completion. Nothing was changed.");
            }
            throw new Error(
              "Meta returned the business assets but no authorization code. That happens when " +
              "the popup is closed with X on the final screen instead of Finish. Run Connect " +
              "with Meta again and press Finish."
            );
          }
          return req("/onboarding/complete", {
            method: "POST",
            body: {
              state: session.state,
              code: auth.code,
              event: info.event,
              waba_id: info.waba_id,
              waba_ids: info.waba_ids,
              phone_number_id: info.phone_number_id,
              business_id: info.business_id,
              name: name,
              business_name: business,
              pin: pin,
              data_localization_region: region
            }
          });
        })
        .then(function (result) {
          window.removeEventListener("message", onMessage);
          setBusy(false);
          props.onCreated(result.bot, result);
        })
        .catch(function (e) {
          window.removeEventListener("message", onMessage);
          setBusy(false);
          setError(errorText(e));
        });
    }

    return h(Modal, {
      title: "Connect a WhatsApp number",
      hint: "Meta Embedded Signup v4: the client enters and verifies their own business number, " +
        "then creates or selects their WhatsApp Business Account. You never see their password, " +
        "and they keep full access to WhatsApp Manager.",
      error: error,
      busy: busy,
      submitLabel: "Start Meta signup",
      onSubmit: submit,
      onClose: props.onClose
    },
      h(Field, { label: "Bot name (internal)" },
        h("input", { value: name, onChange: function (e) { setName(e.target.value); } })),
      h(Field, { label: "Business name (how the bot introduces itself)" },
        h("input", { value: business, onChange: function (e) { setBusiness(e.target.value); } })),
      h(Field, { label: "6-digit PIN (two-step verification for the number)" },
        h("input", {
          value: pin, inputMode: "numeric", maxLength: 6,
          onChange: function (e) { setPin(e.target.value.replace(/\D/g, "")); }
        })),
      h(Field, { label: "Data localisation (optional — stores message data at rest in that country)" },
        h("select", {
          value: region,
          onChange: function (e) { setRegion(e.target.value); }
        },
          h("option", { value: "" }, "No local storage"),
          regions.map(function (code) {
            return h("option", { key: code, value: code }, code);
          }))),
      h("p", { className: "wa-hint" },
        sdkReady ? "Meta SDK ready. " : "Loading the Meta SDK… ",
        "A new number needs a PIN; a WhatsApp Business app coexistence number ignores it.")
    );
  }

  function ManualModal(props) {
    var [form, setForm] = useState({
      name: "WhatsApp bot", business_name: "", phone_number_id: "", waba_id: "",
      access_token: "", app_secret: "", verify_token: ""
    });
    var [busy, setBusy] = useState(false);
    var [error, setError] = useState("");

    function set(key) {
      return function (e) { setForm(Object.assign({}, form, { [key]: e.target.value })); };
    }

    function submit() {
      setBusy(true);
      setError("");
      req("/bots", { method: "POST", body: form })
        .then(function (bot) { setBusy(false); props.onCreated(bot); })
        .catch(function (e) { setBusy(false); setError(errorText(e)); });
    }

    return h(Modal, {
      title: "Add a bot with existing credentials",
      hint: "For a number already set up in Meta Business Manager: paste the Cloud API phone number ID, " +
        "the WABA ID and a permanent system-user token.",
      error: error,
      busy: busy,
      submitLabel: "Create bot",
      onSubmit: submit,
      onClose: props.onClose
    },
      h(Field, { label: "Bot name" }, h("input", { value: form.name, onChange: set("name") })),
      h(Field, { label: "Business name" }, h("input", { value: form.business_name, onChange: set("business_name") })),
      h(Field, { label: "Phone number ID" }, h("input", { value: form.phone_number_id, onChange: set("phone_number_id") })),
      h(Field, { label: "WhatsApp Business Account ID" }, h("input", { value: form.waba_id, onChange: set("waba_id") })),
      h(Field, { label: "Permanent access token" },
        h("input", { type: "password", value: form.access_token, onChange: set("access_token") })),
      h(Field, { label: "App secret (verifies webhooks for this bot)" },
        h("input", { type: "password", value: form.app_secret, onChange: set("app_secret") })),
      h(Field, { label: "Webhook verify token" }, h("input", { value: form.verify_token, onChange: set("verify_token") }))
    );
  }

  // ------------------------------------------------------------------- detail

  function OnboardingCard(props) {
    var bot = props.bot;
    var [state, setState] = useState(null);
    var [error, setError] = useState("");
    var [busy, setBusy] = useState("");
    var [pin, setPin] = useState("");
    var [region, setRegion] = useState("");

    function load() {
      req("/bots/" + bot.id + "/onboarding")
        .then(function (response) {
          setState(response);
          setRegion((response.bot && response.bot.data_localization_region) || "");
        })
        .catch(function (e) { setError(errorText(e)); });
    }

    useEffect(function () { load(); }, [bot.id]);

    function retry() {
      setBusy("retry");
      setError("");
      req("/bots/" + bot.id + "/finish-onboarding", {
        method: "POST",
        body: { pin: pin, data_localization_region: region }
      })
        .then(function () { load(); props.onChanged(); })
        .catch(function (e) { setError(errorText(e)); })
        .then(function () { setBusy(""); });
    }

    function openUrl(url) {
      if (!url) return;
      try { window.open(url, "_blank", "noreferrer"); } catch (_e) {}
    }

    var warnings = (state && state.warnings) || [];
    var steps = (state && state.next_steps) || [];
    var events = (state && state.events) || [];
    var needsAttention = bot.onboarding_status && bot.onboarding_status !== "active";

    return h("div", { className: "wa-card" },
      h("h2", null, "Onboarding",
        h(Badge, {
          style: {
            color: needsAttention ? "#f59e0b" : "#10b981",
            borderColor: needsAttention ? "#f59e0b" : "#10b981"
          }
        }, bot.onboarding_status || "pending")),
      error ? h("div", { className: "wa-error", style: { marginBottom: "10px" } }, error) : null,

      warnings.length
        ? h("div", null, warnings.map(function (warning, index) {
            return h("div", { className: "wa-hint", key: index }, "• " + warning);
          }))
        : h("p", { className: "wa-hint" }, "No outstanding issues detected on this instance."),

      steps.length
        ? h("div", { style: { marginTop: "10px" } },
            h("div", { className: "wa-row-label" }, "Customer-side steps"),
            steps.filter(function (step) { return step.applies !== false; }).map(function (step) {
              return h("div", { className: "wa-doc", key: step.key },
                h("div", { className: "wa-doc-main" },
                  h("div", { className: "wa-doc-title" }, step.label),
                  step.manager_url
                    ? h("div", { className: "wa-doc-meta" }, step.manager_url)
                    : null),
                h(Button, {
                  variant: "outline",
                  size: "sm",
                  onClick: function () { openUrl(step.url || step.manager_url); }
                }, "Open"));
            }))
        : null,

      h("div", { className: "wa-inline", style: { marginTop: "12px" } },
        h(Field, { label: "Registration PIN (only needed to retry registration)" },
          h("input", {
            value: pin, inputMode: "numeric", maxLength: 6, placeholder: "••••••",
            onChange: function (e) { setPin(e.target.value.replace(/\D/g, "")); }
          })),
        h(Field, { label: "Data localisation" },
          h("select", {
            value: region,
            onChange: function (e) { setRegion(e.target.value); }
          },
            h("option", { value: "" }, "None"),
            (((props.config && props.config.data_regions) || [])).map(function (code) {
              return h("option", { key: code, value: code }, code);
            }))),
        h(Button, { onClick: retry, disabled: busy === "retry" },
          busy === "retry" ? "Retrying…" : "Finish onboarding")),

      events.length
        ? h("div", { style: { marginTop: "12px" } },
            h("div", { className: "wa-row-label" }, "Audit trail"),
            events.slice(0, 8).map(function (event) {
              return h("div", { className: "wa-doc", key: event.id },
                h("div", { className: "wa-doc-main" },
                  h("div", { className: "wa-doc-title" }, event.stage + " · " + event.status),
                  h("div", { className: "wa-doc-meta" },
                    fmtTime(event.created_at) + (event.detail ? " · " + event.detail : ""))));
            }))
        : null
    );
  }

  function UsageCard(props) {
    var bot = props.bot;
    var managed = !(props.config && props.config.billing && props.config.billing.managed === false);
    var [usage, setUsage] = useState(null);
    var [error, setError] = useState("");

    useEffect(function () {
      req("/bots/" + bot.id + "/usage")
        .then(function (response) { setUsage(response); })
        .catch(function (e) { setError(errorText(e)); });
    }, [bot.id]);

    if (error) {
      return h("div", { className: "wa-card" }, h("div", { className: "wa-error" }, error));
    }
    if (!usage) {
      return h("div", { className: "wa-card" }, h("p", { className: "wa-hint" }, "Loading usage…"));
    }

    function row(label, value) {
      return h("div", { className: "wa-row" },
        h("span", { className: "wa-row-label" }, label),
        h("span", { className: "wa-row-value" }, String(value)));
    }

    return h("div", { className: "wa-card" },
      h("h2", null, "Usage",
        h(Badge, null, usage.period || "")),
      h("div", { className: "wa-rows" },
        row("Delivered", usage.delivered),
        row("Billable", usage.billable),
        row("Free tier", usage.free_tier),
        row("Unclassified", usage.unknown)),
      !managed
        ? h("p", { className: "wa-hint", style: { marginTop: "10px", marginBottom: 0 } },
            "Local install: these counts stay in this database and are not billed through ABBBLE.")
        : (usage.rate_configured
          ? h("p", { className: "wa-hint", style: { marginTop: "10px", marginBottom: 0 } },
              "Estimated Meta cost " + usage.currency + " " + usage.estimated_meta_cost +
              " · suggested charge " + usage.suggested_charge +
              " (markup applied). Meta bills per delivered message and its rate varies by market.")
          : h("p", { className: "wa-hint", style: { marginTop: "10px", marginBottom: 0 } },
              "Counts are mirrored to the portal, which applies WHATSAPP_SERVICE_RATE_USD and " +
              "WHATSAPP_MARKUP_PERCENT and debits the subscription's credit balance. The local " +
              "estimate above is only a preview.")),
      usage.buckets && usage.buckets.length
        ? h("div", { style: { marginTop: "10px" } },
            usage.buckets.map(function (bucket, index) {
              return h("div", { className: "wa-doc", key: index },
                h("div", { className: "wa-doc-main" },
                  h("div", { className: "wa-doc-title" },
                    (bucket.category || "unknown") + " · " + (bucket.pricing_type || "unknown") +
                    (bucket.subtype ? " · " + bucket.subtype : "")),
                  h("div", { className: "wa-doc-meta" }, bucket.messages + " messages")));
            }))
        : h("p", { className: "wa-hint" }, "No deliveries metered yet in this period.")
    );
  }

  function BotDetail(props) {
    var bot = props.bot;
    var [docs, setDocs] = useState([]);
    var [stats, setStats] = useState({ documents: 0, chunks: 0 });
    var [messages, setMessages] = useState([]);
    var [error, setError] = useState("");
    var [notice, setNotice] = useState("");
    var [busy, setBusy] = useState("");

    var [settings, setSettings] = useState({});
    var [kbText, setKbText] = useState({ title: "", content: "" });
    var [kbUrl, setKbUrl] = useState("");
    var [search, setSearch] = useState({ query: "", hits: null });
    var [preview, setPreview] = useState({ text: "", reply: null });

    useEffect(function () {
      setSettings({
        name: bot.name, business_name: bot.business_name, greeting: bot.greeting,
        system_prompt: bot.system_prompt, kb_mode: bot.kb_mode, kb_url: bot.kb_url,
        status: bot.status
      });
      setError("");
      setNotice("");
      setSearch({ query: "", hits: null });
      setPreview({ text: "", reply: null });
      loadKnowledge();
      loadMessages();
    }, [bot.id]);

    function loadKnowledge() {
      return req("/bots/" + bot.id + "/kb").then(function (response) {
        setDocs(response.documents || []);
        setStats(response.stats || { documents: 0, chunks: 0 });
      }).catch(function (e) { setError(errorText(e)); });
    }

    function loadMessages() {
      return req("/bots/" + bot.id + "/messages?limit=40").then(function (response) {
        setMessages(response.messages || []);
      }).catch(function () { /* conversation log is optional */ });
    }

    function withBusy(key, promise) {
      setBusy(key);
      setError("");
      setNotice("");
      return promise.then(function (result) {
        setBusy("");
        return result;
      }).catch(function (e) {
        setBusy("");
        setError(errorText(e));
        throw e;
      });
    }

    function saveSettings() {
      var body = {
        name: settings.name, business_name: settings.business_name,
        greeting: settings.greeting, system_prompt: settings.system_prompt,
        kb_mode: settings.kb_mode, kb_url: settings.kb_url, status: settings.status
      };
      withBusy("settings", req("/bots/" + bot.id, { method: "PATCH", body: body }))
        .then(function () { setNotice("Settings saved."); props.onChanged(); })
        .catch(function () {});
    }

    function addText() {
      withBusy("text", req("/bots/" + bot.id + "/kb/text", {
        method: "POST", body: { title: kbText.title, content: kbText.content }
      })).then(function (response) {
        setKbText({ title: "", content: "" });
        setStats(response.stats || stats);
        setNotice("Document indexed.");
        loadKnowledge();
        props.onChanged();
      }).catch(function () {});
    }

    function addUrl() {
      withBusy("url", req("/bots/" + bot.id + "/kb/url", {
        method: "POST", body: { url: kbUrl }
      })).then(function (response) {
        setKbUrl("");
        setStats(response.stats || stats);
        setNotice("Page fetched and indexed.");
        loadKnowledge();
        props.onChanged();
      }).catch(function () {});
    }

    function removeDoc(docId) {
      withBusy("doc:" + docId, req("/bots/" + bot.id + "/kb/" + docId, { method: "DELETE" }))
        .then(function (response) {
          setStats(response.stats || stats);
          loadKnowledge();
          props.onChanged();
        }).catch(function () {});
    }

    function runSearch() {
      withBusy("search", req("/bots/" + bot.id + "/kb/search", {
        method: "POST", body: { query: search.query, limit: 5 }
      })).then(function (response) {
        setSearch({ query: search.query, hits: response.hits || [] });
      }).catch(function () {});
    }

    function runPreview() {
      withBusy("preview", req("/bots/" + bot.id + "/preview", {
        method: "POST", body: { text: preview.text }
      })).then(function (response) {
        setPreview({ text: preview.text, reply: response });
      }).catch(function () {});
    }

    function removeBot() {
      if (!window.confirm("Delete " + bot.name + "? Its knowledge base and conversation log go with it.")) return;
      withBusy("delete", req("/bots/" + bot.id, { method: "DELETE" }))
        .then(function () { props.onDeleted(); })
        .catch(function () {});
    }

    function copy(value, label) {
      try {
        window.navigator.clipboard.writeText(value).then(function () { setNotice(label + " copied."); });
      } catch (_e) { setNotice("Copy failed — select the text manually."); }
    }

    var webhookUrl = (props.config && props.config.webhook_url) || "";

    return h("div", { className: "wa-detail" },
      error ? h("div", { className: "wa-error" }, error) : null,
      notice ? h("div", { className: "wa-note" }, notice) : null,

      h(OnboardingCard, { bot: bot, config: props.config, onChanged: props.onChanged }),

      h(UsageCard, { bot: bot, config: props.config }),

      h("div", { className: "wa-card" },
        h("h2", null, bot.name,
          h(Badge, { style: { color: statusTone(bot.status), borderColor: statusTone(bot.status) } }, bot.status)),
        h("div", { className: "wa-rows" },
          h("div", { className: "wa-row" },
            h("span", { className: "wa-row-label" }, "Phone"),
            h("span", { className: "wa-row-value" }, bot.display_phone || "—")),
          h("div", { className: "wa-row" },
            h("span", { className: "wa-row-label" }, "Phone number ID"),
            h("span", { className: "wa-row-value wa-mono" }, bot.phone_number_id || "—")),
          h("div", { className: "wa-row" },
            h("span", { className: "wa-row-label" }, "WABA ID"),
            h("span", { className: "wa-row-value wa-mono" }, bot.waba_id || "—")),
          h("div", { className: "wa-row" },
            h("span", { className: "wa-row-label" }, "Token"),
            h("span", { className: "wa-row-value wa-mono" }, bot.token_set ? bot.token_preview : "not set")),
          h("div", { className: "wa-row" },
            h("span", { className: "wa-row-label" }, "Webhook signatures"),
            h("span", { className: "wa-row-value" }, bot.app_secret_set ? "verified (app secret set)" : "UNSIGNED — set an app secret"))
        ),
        h("div", { className: "wa-field", style: { marginTop: "12px", marginBottom: 0 } },
          h("span", null, "Webhook URL (paste into the Meta app's WhatsApp configuration)"),
          h("div", { className: "wa-inline" },
            h("input", { readOnly: true, value: webhookUrl, className: "wa-input wa-mono" }),
            h(Button, { variant: "outline", onClick: function () { copy(webhookUrl, "Webhook URL"); } }, "Copy")))
      ),

      h("div", { className: "wa-card" },
        h("h2", null, "Knowledge base",
          h(Badge, null, stats.documents + " docs · " + stats.chunks + " chunks")),
        h("p", { className: "wa-hint" },
          "The bot answers only from this material. Paste the business's FAQ, policies and pricing, " +
          "or point at their public help page."),
        h(Field, { label: "Mode" },
          h("select", {
            value: settings.kb_mode || "none",
            onChange: function (e) { setSettings(Object.assign({}, settings, { kb_mode: e.target.value })); }
          },
            h("option", { value: "none" }, "No knowledge base (general answers + handoff)"),
            h("option", { value: "documents" }, "Documents I add below"),
            h("option", { value: "url" }, "An online knowledge base URL"))),

        h("div", { className: "wa-inline" },
          h(Field, { label: "Knowledge base URL" },
            h("input", { value: kbUrl, placeholder: "https://client.example.com/help", onChange: function (e) { setKbUrl(e.target.value); } })),
          h(Button, { onClick: addUrl, disabled: busy === "url" || !kbUrl.trim() },
            busy === "url" ? "Fetching…" : "Ingest URL")),

        h("div", { className: "wa-field" },
          h("span", null, "Add a document"),
          h("input", { value: kbText.title, placeholder: "Title (e.g. Refund policy)", onChange: function (e) { setKbText(Object.assign({}, kbText, { title: e.target.value })); } })),
        h("div", { className: "wa-field" },
          h("textarea", {
            value: kbText.content,
            placeholder: "Paste the content…",
            onChange: function (e) { setKbText(Object.assign({}, kbText, { content: e.target.value })); }
          })),
        h(Button, { onClick: addText, disabled: busy === "text" || !kbText.content.trim() },
          busy === "text" ? "Indexing…" : "Index document"),

        docs.length ? h("div", { style: { marginTop: "12px" } },
          docs.map(function (doc) {
            return h("div", { className: "wa-doc", key: doc.id },
              h("div", { className: "wa-doc-main" },
                h("div", { className: "wa-doc-title" }, doc.title || "Untitled"),
                h("div", { className: "wa-doc-meta" },
                  doc.kind + " · " + doc.char_count + " chars · " + fmtTime(doc.created_at) +
                  (doc.source_url ? " · " + doc.source_url : ""))),
              h(Button, { variant: "outline", size: "sm", onClick: function () { removeDoc(doc.id); }, disabled: busy === "doc:" + doc.id }, "Remove")
            );
          })
        ) : h("p", { className: "wa-hint", style: { marginTop: "12px", marginBottom: 0 } }, "No documents yet."),

        h("div", { className: "wa-inline", style: { marginTop: "12px" } },
          h(Field, { label: "Test retrieval" },
            h("input", { value: search.query, placeholder: "Ask what a customer would ask", onChange: function (e) { setSearch({ query: e.target.value, hits: search.hits }); } })),
          h(Button, { variant: "outline", onClick: runSearch, disabled: busy === "search" || !search.query.trim() }, "Search")),
        search.hits ? h("div", null,
          search.hits.length ? search.hits.map(function (hit, index) {
            return h("div", { className: "wa-preview", key: index }, hit.text);
          }) : h("p", { className: "wa-hint" }, "No matching chunk. The bot would hand off.")
        ) : null
      ),

      h("div", { className: "wa-card" },
        h("h2", null, "Try it"),
        h("p", { className: "wa-hint" }, "Runs the real prompt and retrieval without sending anything to a customer."),
        h("div", { className: "wa-field" },
          h("textarea", {
            value: preview.text,
            placeholder: "Hi, what is your return window?",
            onChange: function (e) { setPreview({ text: e.target.value, reply: preview.reply }); }
          })),
        h(Button, { onClick: runPreview, disabled: busy === "preview" || !preview.text.trim() },
          busy === "preview" ? "Thinking…" : "Preview reply"),
        preview.reply ? h("div", null,
          h("div", { className: "wa-preview" }, preview.reply.reply),
          h("p", { className: "wa-hint", style: { marginTop: "6px" } },
            (preview.reply.handoff ? "Would hand off to a human. " : "Answered from the knowledge base. ") +
            "Grounded in " + ((preview.reply.sources || []).length) + " chunk(s).")
        ) : null
      ),

      h("div", { className: "wa-card" },
        h("h2", null, "Recent conversations",
          h(Button, { variant: "outline", size: "sm", onClick: loadMessages }, "Refresh")),
        messages.length ? messages.map(function (message) {
          return h("div", { className: "wa-msg", key: message.id },
            h("div", { className: "wa-msg-head" },
              h("strong", null, message.direction === "in" ? "Customer" : "Bot"),
              h("span", null, message.wa_id),
              h("span", null, message.status),
              h("span", null, fmtTime(message.created_at))),
            h("div", { className: "wa-msg-body" }, message.body || "(non-text message)"));
        }) : h("p", { className: "wa-hint" }, "No messages yet. Send one from WhatsApp once the webhook is live.")
      ),

      h("div", { className: "wa-card" },
        h("h2", null, "Settings"),
        h(Field, { label: "Bot name" },
          h("input", { value: settings.name || "", onChange: function (e) { setSettings(Object.assign({}, settings, { name: e.target.value })); } })),
        h(Field, { label: "Business name" },
          h("input", { value: settings.business_name || "", onChange: function (e) { setSettings(Object.assign({}, settings, { business_name: e.target.value })); } })),
        h(Field, { label: "Greeting (first reply only)" },
          h("input", { value: settings.greeting || "", onChange: function (e) { setSettings(Object.assign({}, settings, { greeting: e.target.value })); } })),
        h(Field, { label: "Custom system prompt (optional — overrides the default persona)" },
          h("textarea", { value: settings.system_prompt || "", onChange: function (e) { setSettings(Object.assign({}, settings, { system_prompt: e.target.value })); } })),
        h(Field, { label: "Status" },
          h("select", {
            value: settings.status || "active",
            onChange: function (e) { setSettings(Object.assign({}, settings, { status: e.target.value })); }
          },
            h("option", { value: "active" }, "Active"),
            h("option", { value: "paused" }, "Paused"),
            h("option", { value: "pending" }, "Pending"))),
        h("div", { className: "wa-inline" },
          h(Button, { onClick: saveSettings, disabled: busy === "settings" }, busy === "settings" ? "Saving…" : "Save settings"),
          h("div", { className: "wa-spacer" }),
          h(Button, { variant: "outline", onClick: removeBot, disabled: busy === "delete" }, "Delete bot"))
      )
    );
  }

  // ---------------------------------------------------------------------- app

  function App() {
    var [bots, setBots] = useState([]);
    var [config, setConfig] = useState(null);
    var [selectedId, setSelectedId] = useState("");
    var [loading, setLoading] = useState(true);
    var [error, setError] = useState("");
    var [signup, setSignup] = useState(false);
    var [manual, setManual] = useState(false);

    var selected = null;
    for (var i = 0; i < bots.length; i += 1) {
      if (bots[i].id === selectedId) selected = bots[i];
    }

    var refresh = useCallback(function () {
      return Promise.all([req("/bots"), req("/config")])
        .then(function (results) {
          var list = results[0].bots || [];
          setBots(list);
          setConfig(results[1]);
          setError("");
          setLoading(false);
          setSelectedId(function (current) {
            for (var index = 0; index < list.length; index += 1) {
              if (list[index].id === current) return current;
            }
            return list.length ? list[0].id : "";
          });
        })
        .catch(function (e) {
          setLoading(false);
          setError(errorText(e));
        });
    }, []);

    useEffect(function () { refresh(); }, [refresh]);

    function afterCreate(bot) {
      setSignup(false);
      setManual(false);
      setSelectedId(bot.id);
      refresh();
    }

    var signupReady = !!(config && config.signup_ready);
    var entitlement = (config && config.entitlement) || null;
    var unpaid = !!(entitlement && entitlement.paid === false);

    return h("div", { className: "wa-page" },
      h("div", { className: "wa-head" },
        h("div", null,
          h("h1", null, "WhatsApp Bots"),
          h("p", null,
            "Customer-support bots on the official Meta WhatsApp Business Platform. Each bot has its own " +
            "phone number, knowledge base and conversation log. Separate from the WhatsApp bridge that " +
            "lets you talk to Minerva itself.")),
        h("div", { className: "wa-actions" },
          h(Button, {
            onClick: function () { setSignup(true); },
            disabled: unpaid,
            title: unpaid
              ? "An active paid subscription is required"
              : (signupReady ? "" : "Set META_APP_ID and META_CONFIG_ID to enable Embedded Signup")
          }, "Connect with Meta"),
          h(Button, {
            variant: "outline",
            onClick: function () { setManual(true); },
            disabled: unpaid,
            title: unpaid ? "An active paid subscription is required" : ""
          }, "Add manually"),
          h(Button, { variant: "outline", onClick: refresh }, "Refresh"))),

      !signupReady && config ? h("div", { className: "wa-note" },
        "Embedded Signup is not configured on this instance yet. Set ",
        h("code", null, "META_APP_ID"), ", ", h("code", null, "META_APP_SECRET"), " and ",
        h("code", null, "META_CONFIG_ID"), " in the container environment, then reload. ",
        "You can still add a bot manually with an existing Cloud API token.") : null,

      config && !config.has_app_secret ? h("div", { className: "wa-note" },
        "No ", h("code", null, "META_APP_SECRET"),
        " on this instance: inbound webhooks cannot be signature-verified, so bots will reject them unless ",
        h("code", null, "WHATSAPP_BOTS_ALLOW_UNSIGNED=1"), " is set for testing.") : null,

      config && config.billing_ready === false &&
      (!config.billing || config.billing.mode === "solution_partner") ? h("div", { className: "wa-note" },
        "Solution Partner billing is not configured on the portal. Set ",
        h("code", null, "WHATSAPP_CREDIT_LINE_ID"), " and ",
        h("code", null, "WHATSAPP_SYSTEM_TOKEN"),
        " there before onboarding: without a shared credit line the customer has no payment method, ",
        "and Meta stops delivering service messages after the 1,000 messages/number/month free tier.") : null,

      config && config.billing && config.billing.managed === false ? h("div", { className: "wa-note" },
        "Local install (Tech Provider): each customer adds their own payment method in " +
        "WhatsApp Manager. Usage is counted in this database and is not billed through ABBBLE.") : null,

      unpaid ? h("div", { className: "wa-note" },
        "WhatsApp bots require an active paid Minerva subscription (current plan: " +
        (entitlement.plan || "free") + "). Creating bots and answering customers are both " +
        "blocked until the subscription is active. ",
        entitlement.upgrade_url
          ? h("a", {
              href: entitlement.upgrade_url, target: "_blank", rel: "noreferrer",
              style: { textDecoration: "underline" }
            }, "Open plans")
          : null) : null,

      error ? h("div", { className: "wa-error" }, error) : null,

      h("div", { className: "wa-grid" },
        h("div", { className: "wa-list" },
          loading ? h("div", { className: "wa-empty" }, "Loading…") : null,
          !loading && !bots.length ? h("div", { className: "wa-empty" },
            "No bots yet. Connect a number with Meta to create the first one.") : null,
          bots.map(function (bot) {
            return h("button", {
              key: bot.id,
              className: "wa-item" + (bot.id === selectedId ? " wa-item--active" : ""),
              onClick: function () { setSelectedId(bot.id); }
            },
              h("div", { className: "wa-item-top" },
                h("span", { className: "wa-item-name" }, bot.name),
                h(Badge, { style: { color: statusTone(bot.status), borderColor: statusTone(bot.status) } }, bot.status)),
              h("span", { className: "wa-item-sub" }, bot.display_phone || bot.phone_number_id || "no number"),
              h("span", { className: "wa-item-sub" },
                bot.kb_documents + " docs · " + bot.kb_chunks + " chunks" +
                (bot.onboarding_status && bot.onboarding_status !== "active"
                  ? " · " + bot.onboarding_status
                  : "")));
          })
        ),
        h("div", null,
          selected
            ? h(BotDetail, {
                bot: selected, config: config, onChanged: refresh,
                onDeleted: function () { setSelectedId(""); refresh(); }
              })
            : h("div", { className: "wa-empty" }, "Select a bot, or connect a new WhatsApp number."))
      ),

      signup ? h(SignupModal, { config: config, onClose: function () { setSignup(false); }, onCreated: afterCreate }) : null,
      manual ? h(ManualModal, { onClose: function () { setManual(false); }, onCreated: afterCreate }) : null
    );
  }

  if (window.__HERMES_PLUGINS__ && typeof window.__HERMES_PLUGINS__.register === "function") {
    window.__HERMES_PLUGINS__.register("whatsapp_bots", App);
  }
})();
