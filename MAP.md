# LAMAT App — Project Map

Full-depth directory tree of the Flutter app root, generated from directory listings only
(no file contents are read). `# N files` is a recursive file count per directory.

**Generated file — do not hand-edit.** Regenerate with:

```bash
python tools/gen_project_map.py
```

Excluded on purpose (AGENTS.md Rule 5): `build/`, `android/`, `ios/`, `.dart_tool/`, `.git/`,
`.idea/`, `.vscode/`, `.workbuddy*/`, plus tooling noise — Python caches (`__pycache__/`,
`.pytest_cache/`, `.mypy_cache/`, `.ruff_cache/`), virtualenvs (`.venv/`, `venv/`, `env/`),
and CI/config dirs (`.github/`, `.hermes/`, `.turbo/`, `.next/`, ...). Paths ignored by
`.gitignore` (runtime state, build output, local secrets, tsc/vite artifacts) are excluded
too. `third_party/` is capped at 3 levels deep.

```
app/
├── acp_adapter/   # 14 files
│   ├── __init__.py
│   ├── __main__.py
│   ├── auth.py
│   ├── commands.py
│   ├── content.py
│   ├── edit_approval.py
│   ├── entry.py
│   ├── events.py
│   ├── model_catalog.py
│   ├── permissions.py
│   ├── provenance.py
│   ├── server.py
│   ├── session.py
│   └── tools.py
├── agent/   # 318 files, 8 dirs
│   ├── lsp/   # 11 files
│   │   ├── __init__.py
│   │   ├── cli.py
│   │   ├── client.py
│   │   ├── eventlog.py
│   │   ├── install.py
│   │   ├── manager.py
│   │   ├── protocol.py
│   │   ├── range_shift.py
│   │   ├── reporter.py
│   │   ├── servers.py
│   │   └── workspace.py
│   ├── monitoring/   # 9 files
│   │   ├── __init__.py
│   │   ├── cron_health.py
│   │   ├── emitter.py
│   │   ├── events.py
│   │   ├── gateway_health.py
│   │   ├── gateway_health_export.py
│   │   ├── otlp_exporter.py
│   │   ├── policy.py
│   │   └── redaction.py
│   ├── pet/   # 11 files, 1 dirs
│   │   ├── generate/   # 5 files
│   │   │   ├── __init__.py
│   │   │   ├── atlas.py
│   │   │   ├── imagegen.py
│   │   │   ├── orchestrate.py
│   │   │   └── prompts.py
│   │   ├── __init__.py
│   │   ├── constants.py
│   │   ├── manifest.py
│   │   ├── render.py
│   │   ├── state.py
│   │   └── store.py
│   ├── proxy_sources/   # 2 files
│   │   ├── __init__.py
│   │   └── iron_proxy.py
│   ├── secret_sources/   # 7 files
│   │   ├── __init__.py
│   │   ├── _cache.py
│   │   ├── base.py
│   │   ├── bitwarden.py
│   │   ├── command.py
│   │   ├── onepassword.py
│   │   └── registry.py
│   ├── transports/   # 11 files
│   │   ├── __init__.py
│   │   ├── anthropic.py
│   │   ├── base.py
│   │   ├── bedrock.py
│   │   ├── chat_completions.py
│   │   ├── codex.py
│   │   ├── codex_app_server.py
│   │   ├── codex_app_server_session.py
│   │   ├── codex_event_projector.py
│   │   ├── hermes_tools_mcp_server.py
│   │   └── types.py
│   ├── vault_backends/   # 6 files
│   │   ├── __init__.py
│   │   ├── base.py
│   │   ├── bitwarden.py
│   │   ├── local.py
│   │   ├── onepassword.py
│   │   └── unlock.py
│   ├── verify/   # 4 files
│   │   ├── __init__.py
│   │   ├── environment.py
│   │   ├── recipes.py
│   │   └── runner.py
│   ├── AGENTS.md
│   ├── __init__.py
│   ├── abbble_billing.py
│   ├── account_usage.py
│   ├── acp_openai_bridge.py
│   ├── activity_tracking.py
│   ├── agent_init.py
│   ├── agent_runtime_helpers.py
│   ├── anthropic_adapter.py
│   ├── anthropic_credentials.py
│   ├── anthropic_endpoints.py
│   ├── anthropic_message_convert.py
│   ├── anthropic_thinking_policy.py
│   ├── anthropic_thinking_replay.py
│   ├── api_error_summary.py
│   ├── api_request_hooks.py
│   ├── async_utils.py
│   ├── aux_accounting.py
│   ├── auxiliary_async_rebuild.py
│   ├── auxiliary_client.py
│   ├── auxiliary_fallback_recovery.py
│   ├── auxiliary_health.py
│   ├── auxiliary_hooks.py
│   ├── auxiliary_local_runtime.py
│   ├── auxiliary_reasoning_floor.py
│   ├── auxiliary_structured_output.py
│   ├── auxiliary_unavailable.py
│   ├── auxiliary_wire.py
│   ├── azure_identity_adapter.py
│   ├── backend_identity.py
│   ├── background_review.py
│   ├── battery.py
│   ├── bedrock_adapter.py
│   ├── billing_links.py
│   ├── billing_usage.py
│   ├── billing_view.py
│   ├── bounded_response.py
│   ├── browser_provider.py
│   ├── browser_registry.py
│   ├── chat_completion_helpers.py
│   ├── chat_completion_helpers_relay.py
│   ├── chat_completion_nonstream.py
│   ├── chat_completion_stream_monitor.py
│   ├── chat_completion_wait_notice.py
│   ├── client_lifecycle.py
│   ├── codex_headers.py
│   ├── codex_responses_adapter.py
│   ├── codex_runtime.py
│   ├── codex_runtime_history_seed.py
│   ├── coding_context.py
│   ├── command_token_source.py
│   ├── compaction_display.py
│   ├── compression_facade.py
│   ├── compression_marker.py
│   ├── context_breakdown.py
│   ├── context_compressor.py
│   ├── context_compressor_summary.py
│   ├── context_engine.py
│   ├── context_file_sources.py
│   ├── context_pin.py
│   ├── context_references.py
│   ├── conversation_compression.py
│   ├── conversation_compression_archive.py
│   ├── conversation_compression_manual.py
│   ├── conversation_compression_reply_anchor.py
│   ├── conversation_loop.py
│   ├── copilot_acp_client.py
│   ├── credential_persistence.py
│   ├── credential_pool.py
│   ├── credential_pool_admin.py
│   ├── credential_pool_model_cooldowns.py
│   ├── credential_pool_plugin.py
│   ├── credential_sources.py
│   ├── credits_tracker.py
│   ├── curator.py
│   ├── curator_backup.py
│   ├── deadline.py
│   ├── delegation_context.py
│   ├── display.py
│   ├── empty_response_guard.py
│   ├── error_classifier.py
│   ├── error_surface.py
│   ├── errors.py
│   ├── estop.py
│   ├── fallback_cooldown.py
│   ├── fast_mode.py
│   ├── file_safety.py
│   ├── gemini_native_adapter.py
│   ├── gemini_schema.py
│   ├── history_commentary.py
│   ├── i18n.py
│   ├── i18n_languages.py
│   ├── i18n_layers.py
│   ├── image_eviction_policy.py
│   ├── image_gen_provider.py
│   ├── image_gen_registry.py
│   ├── image_routing.py
│   ├── image_token_cost.py
│   ├── inline_tool_executors.py
│   ├── insights.py
│   ├── interrupt_compat.py
│   ├── interrupt_control.py
│   ├── interrupt_scope.py
│   ├── iteration_budget.py
│   ├── jiter_preload.py
│   ├── kanban_stop.py
│   ├── kanban_turn_recovery.py
│   ├── lazy_forward.py
│   ├── learn_prompt.py
│   ├── learning_graph.py
│   ├── learning_graph_render.py
│   ├── learning_mutations.py
│   ├── legacy_cli.py
│   ├── lmstudio_reasoning.py
│   ├── manual_compression_feedback.py
│   ├── markdown_tables.py
│   ├── memory_manager.py
│   ├── memory_provider.py
│   ├── message_content.py
│   ├── message_metadata.py
│   ├── message_sanitization.py
│   ├── micro_compaction.py
│   ├── moa_alternation.py
│   ├── moa_loop.py
│   ├── moa_trace.py
│   ├── model_metadata.py
│   ├── model_metadata_http.py
│   ├── models_dev.py
│   ├── moonshot_schema.py
│   ├── native_compaction.py
│   ├── notification_presentation.py
│   ├── nous_rate_guard.py
│   ├── nous_wire.py
│   ├── onboarding.py
│   ├── oneshot.py
│   ├── oneshot_footprint.py
│   ├── opencode_affinity.py
│   ├── outbound_webhooks.py
│   ├── periodic_scheduler.py
│   ├── plan_prompt.py
│   ├── plugin_llm.py
│   ├── plugin_stream_hooks.py
│   ├── portal_tags.py
│   ├── process_bootstrap.py
│   ├── prompt_builder.py
│   ├── prompt_cache_boundary.py
│   ├── prompt_cache_scope.py
│   ├── prompt_caching.py
│   ├── provider_base.py
│   ├── provider_media.py
│   ├── provider_projection.py
│   ├── provider_registry.py
│   ├── proxy_bypass.py
│   ├── rate_limit_credits.py
│   ├── rate_limit_tracker.py
│   ├── reactions.py
│   ├── reasoning_effort.py
│   ├── reasoning_params.py
│   ├── reasoning_summaries.py
│   ├── reasoning_timeouts.py
│   ├── redact.py
│   ├── relay_cwd.py
│   ├── relay_llm.py
│   ├── relay_runtime.py
│   ├── relay_tools.py
│   ├── repetition_guard.py
│   ├── replay_cleanup.py
│   ├── retry_utils.py
│   ├── review_engine.py
│   ├── review_idle_queue.py
│   ├── runtime_cwd.py
│   ├── runtime_self_protection.py
│   ├── sdk_transform_bypass.py
│   ├── search_policy.py
│   ├── secret_scope.py
│   ├── served_model.py
│   ├── session_activity.py
│   ├── session_persistence.py
│   ├── shell_hooks.py
│   ├── side_question.py
│   ├── skill_bundles.py
│   ├── skill_commands.py
│   ├── skill_preprocessing.py
│   ├── skill_utils.py
│   ├── ssl_verify.py
│   ├── status_output.py
│   ├── stream_delivery.py
│   ├── stream_diag.py
│   ├── stream_single_writer.py
│   ├── subagent_lifecycle.py
│   ├── subdirectory_hints.py
│   ├── subscription_view.py
│   ├── surface_switch.py
│   ├── system_prompt.py
│   ├── terminal_approval_batch.py
│   ├── terminal_env_provider.py
│   ├── terminal_env_registry.py
│   ├── think_scrubber.py
│   ├── thinking_timeout_guidance.py
│   ├── thread_scoped_output.py
│   ├── title_generator.py
│   ├── tool_call_batches.py
│   ├── tool_dispatch_helpers.py
│   ├── tool_executor.py
│   ├── tool_guardrails.py
│   ├── tool_result_classification.py
│   ├── trace_upload.py
│   ├── trajectory.py
│   ├── transcript_repair.py
│   ├── transcription_provider.py
│   ├── transcription_registry.py
│   ├── tts_provider.py
│   ├── tts_registry.py
│   ├── turn_api_call.py
│   ├── turn_api_error.py
│   ├── turn_api_request.py
│   ├── turn_author.py
│   ├── turn_context.py
│   ├── turn_context_compaction.py
│   ├── turn_empty_response.py
│   ├── turn_explainers.py
│   ├── turn_facade.py
│   ├── turn_facade_lease.py
│   ├── turn_failure_copy.py
│   ├── turn_final_response.py
│   ├── turn_finalizer.py
│   ├── turn_iteration_prep.py
│   ├── turn_liveness.py
│   ├── turn_loop_errors.py
│   ├── turn_overflow.py
│   ├── turn_preflight.py
│   ├── turn_preflight_gate.py
│   ├── turn_recovery.py
│   ├── turn_recovery_autorecover.py
│   ├── turn_request_assembly.py
│   ├── turn_response_check.py
│   ├── turn_response_intake.py
│   ├── turn_retry_state.py
│   ├── turn_stop_gates.py
│   ├── turn_summary.py
│   ├── turn_tool_round.py
│   ├── turn_tool_validation.py
│   ├── turn_truncation.py
│   ├── turn_usage.py
│   ├── usage_anchor.py
│   ├── usage_pricing.py
│   ├── vault_login_classifier.py
│   ├── vault_store.py
│   ├── verification_evidence.py
│   ├── verification_stop.py
│   ├── verify_hooks.py
│   ├── vertex_adapter.py
│   ├── video_gen_provider.py
│   ├── video_gen_registry.py
│   ├── vision_message_prep.py
│   ├── web_search_provider.py
│   └── web_search_registry.py
├── apps/   # 3840 files, 3 dirs
│   ├── bootstrap-installer/   # 48 files, 3 dirs
│   │   ├── public/   # 1 files
│   │   │   └── nous-girl.png
│   │   ├── src/   # 16 files, 3 dirs
│   │   │   ├── components/   # 4 files
│   │   │   │   ├── brand-mark.tsx
│   │   │   │   ├── button.tsx
│   │   │   │   ├── hackery-button.tsx
│   │   │   │   └── loader.tsx
│   │   │   ├── lib/   # 2 files
│   │   │   │   ├── format.ts
│   │   │   │   └── utils.ts
│   │   │   ├── routes/   # 4 files
│   │   │   │   ├── failure.tsx
│   │   │   │   ├── progress.tsx
│   │   │   │   ├── success.tsx
│   │   │   │   └── welcome.tsx
│   │   │   ├── app.tsx
│   │   │   ├── main.tsx
│   │   │   ├── store.ts
│   │   │   ├── styles.css
│   │   │   ├── theme.ts
│   │   │   └── vite-env.d.ts
│   │   ├── src-tauri/   # 24 files, 3 dirs
│   │   │   ├── capabilities/   # 1 files
│   │   │   │   └── default.json
│   │   │   ├── icons/   # 9 files, 1 dirs
│   │   │   │   ├── icon.icon/   # 4 files, 1 dirs
│   │   │   │   │   ├── Assets/   # 3 files
│   │   │   │   │   │   ├── art-dark.png
│   │   │   │   │   │   ├── art-light.png
│   │   │   │   │   │   └── mono.png
│   │   │   │   │   └── icon.json
│   │   │   │   ├── 128x128.png
│   │   │   │   ├── 128x128@2x.png
│   │   │   │   ├── 32x32.png
│   │   │   │   ├── icon.icns
│   │   │   │   └── icon.ico
│   │   │   ├── src/   # 8 files
│   │   │   │   ├── bootstrap.rs
│   │   │   │   ├── events.rs
│   │   │   │   ├── install_script.rs
│   │   │   │   ├── lib.rs
│   │   │   │   ├── main.rs
│   │   │   │   ├── paths.rs
│   │   │   │   ├── powershell.rs
│   │   │   │   └── update.rs
│   │   │   ├── Cargo.toml
│   │   │   ├── Info.plist
│   │   │   ├── build.rs
│   │   │   ├── entitlements.plist
│   │   │   ├── minerva-setup.manifest
│   │   │   └── tauri.conf.json
│   │   ├── .gitignore
│   │   ├── eslint.config.mjs
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── tsconfig.node.json
│   │   └── vite.config.ts
│   ├── desktop/   # 3748 files, 8 dirs
│   │   ├── assets/   # 74 files, 2 dirs
│   │   │   ├── appx/   # 62 files
│   │   │   │   ├── Square150x150Logo.png
│   │   │   │   ├── Square150x150Logo.scale-125.png
│   │   │   │   ├── Square150x150Logo.scale-150.png
│   │   │   │   ├── Square150x150Logo.scale-200.png
│   │   │   │   ├── Square150x150Logo.scale-400.png
│   │   │   │   ├── Square44x44Logo.png
│   │   │   │   ├── Square44x44Logo.scale-125.png
│   │   │   │   ├── Square44x44Logo.scale-150.png
│   │   │   │   ├── Square44x44Logo.scale-200.png
│   │   │   │   ├── Square44x44Logo.scale-400.png
│   │   │   │   ├── Square44x44Logo.targetsize-16.png
│   │   │   │   ├── Square44x44Logo.targetsize-16_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-16_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-20.png
│   │   │   │   ├── Square44x44Logo.targetsize-20_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-20_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-24.png
│   │   │   │   ├── Square44x44Logo.targetsize-24_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-24_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-256.png
│   │   │   │   ├── Square44x44Logo.targetsize-256_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-256_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-30.png
│   │   │   │   ├── Square44x44Logo.targetsize-30_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-30_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-32.png
│   │   │   │   ├── Square44x44Logo.targetsize-32_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-32_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-36.png
│   │   │   │   ├── Square44x44Logo.targetsize-36_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-36_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-40.png
│   │   │   │   ├── Square44x44Logo.targetsize-40_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-40_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-48.png
│   │   │   │   ├── Square44x44Logo.targetsize-48_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-48_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-60.png
│   │   │   │   ├── Square44x44Logo.targetsize-60_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-60_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-64.png
│   │   │   │   ├── Square44x44Logo.targetsize-64_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-64_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-72.png
│   │   │   │   ├── Square44x44Logo.targetsize-72_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-72_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-80.png
│   │   │   │   ├── Square44x44Logo.targetsize-80_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-80_altform-unplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-96.png
│   │   │   │   ├── Square44x44Logo.targetsize-96_altform-lightunplated.png
│   │   │   │   ├── Square44x44Logo.targetsize-96_altform-unplated.png
│   │   │   │   ├── StoreLogo.png
│   │   │   │   ├── StoreLogo.scale-125.png
│   │   │   │   ├── StoreLogo.scale-150.png
│   │   │   │   ├── StoreLogo.scale-200.png
│   │   │   │   ├── StoreLogo.scale-400.png
│   │   │   │   ├── Wide310x150Logo.png
│   │   │   │   ├── Wide310x150Logo.scale-125.png
│   │   │   │   ├── Wide310x150Logo.scale-150.png
│   │   │   │   ├── Wide310x150Logo.scale-200.png
│   │   │   │   └── Wide310x150Logo.scale-400.png
│   │   │   ├── icon.icon/   # 4 files, 1 dirs
│   │   │   │   ├── Assets/   # 3 files
│   │   │   │   │   ├── art-dark.png
│   │   │   │   │   ├── art-light.png
│   │   │   │   │   └── mono.png
│   │   │   │   └── icon.json
│   │   │   ├── icon-dark.icns
│   │   │   ├── icon-dark.ico
│   │   │   ├── icon-dark.png
│   │   │   ├── icon-mac.png
│   │   │   ├── icon.icns
│   │   │   ├── icon.ico
│   │   │   ├── icon.png
│   │   │   └── msix-manifest.xml
│   │   ├── e2e/   # 72 files, 2 dirs
│   │   │   ├── core/   # 21 files
│   │   │   │   ├── README.md
│   │   │   │   ├── boot-lifecycle.spec.ts
│   │   │   │   ├── harness.ts
│   │   │   │   ├── interactive-prompts.spec.ts
│   │   │   │   ├── interrupted-reply.spec.ts
│   │   │   │   ├── known.ts
│   │   │   │   ├── lineage-compaction-prompt.spec.ts
│   │   │   │   ├── lineage-rotation.spec.ts
│   │   │   │   ├── lineage-sidebar.spec.ts
│   │   │   │   ├── onboarding-first-chat.spec.ts
│   │   │   │   ├── oracle.ts
│   │   │   │   ├── packaged-smoke.spec.ts
│   │   │   │   ├── playwright.config.ts
│   │   │   │   ├── provider.ts
│   │   │   │   ├── relay-managed-steer.spec.ts
│   │   │   │   ├── remote-helpers.ts
│   │   │   │   ├── remote-secondary.spec.ts
│   │   │   │   ├── remote-topology.spec.ts
│   │   │   │   ├── reply-settle-paths.spec.ts
│   │   │   │   ├── switch-back-race.spec.ts
│   │   │   │   └── transcript-integrity.spec.ts
│   │   │   ├── update/   # 11 files
│   │   │   │   ├── app-update.spec.ts
│   │   │   │   ├── build-fail.spec.ts
│   │   │   │   ├── first-run.spec.ts
│   │   │   │   ├── gates.spec.ts
│   │   │   │   ├── gates.ts
│   │   │   │   ├── github-edge.ts
│   │   │   │   ├── global-setup.ts
│   │   │   │   ├── harness.ts
│   │   │   │   ├── playwright.config.ts
│   │   │   │   ├── seed.py
│   │   │   │   └── update-concurrency.spec.ts
│   │   │   ├── at-rest-connection-token.spec.ts
│   │   │   ├── batch-clarify.spec.ts
│   │   │   ├── boot-failure.spec.ts
│   │   │   ├── boot.spec.ts
│   │   │   ├── bot-screen-stale-status-reply.spec.ts
│   │   │   ├── chat.spec.ts
│   │   │   ├── completed-reply-refresh.spec.ts
│   │   │   ├── correction-session-switch.spec.ts
│   │   │   ├── electron-binary.ts
│   │   │   ├── electron-binary.unit.test.ts
│   │   │   ├── fix-electron-tracing.ts
│   │   │   ├── fixtures.ts
│   │   │   ├── fleet-profile-rail.spec.ts
│   │   │   ├── group-approval-click-submits.spec.ts
│   │   │   ├── group-member-backend-failure.spec.ts
│   │   │   ├── group-turn-integrity.spec.ts
│   │   │   ├── hidden-history-messages.spec.ts
│   │   │   ├── image-attachment-resume.spec.ts
│   │   │   ├── interim-messages.spec.ts
│   │   │   ├── large-session-resume.spec.ts
│   │   │   ├── markdown-overflow.spec.ts
│   │   │   ├── messages-below-position.spec.ts
│   │   │   ├── new-bot-config-on-disk.spec.ts
│   │   │   ├── onboarding.spec.ts
│   │   │   ├── peer-device-reset.spec.ts
│   │   │   ├── profile-soul-missing.spec.ts
│   │   │   ├── provider-setup-owner.spec.ts
│   │   │   ├── queue-turn-boundary.spec.ts
│   │   │   ├── real-session-builder.ts
│   │   │   ├── remote-oauth-recovery.spec.ts
│   │   │   ├── run-tmp.ts
│   │   │   ├── session-compression-and-queue-stop.spec.ts
│   │   │   ├── sidebar-states.spec.ts
│   │   │   ├── submit-drift.spec.ts
│   │   │   ├── test.ts
│   │   │   ├── timeline-position.spec.ts
│   │   │   ├── unread-dot-restart.spec.ts
│   │   │   ├── visual-snapshot.ts
│   │   │   ├── warm-resume-jitter.spec.ts
│   │   │   └── window-input.unit.test.ts
│   │   ├── electron/   # 627 files, 7 dirs
│   │   │   ├── find-in-page-native-fixture/   # 1 files
│   │   │   │   └── package.json
│   │   │   ├── fixtures/   # 2 files
│   │   │   │   ├── source-backend.py
│   │   │   │   └── system-ca.ts
│   │   │   ├── minimize-to-tray-native-fixture/   # 1 files
│   │   │   │   └── main.ts
│   │   │   ├── native/   # 8 files
│   │   │   │   ├── command-screenshot-monitor.m
│   │   │   │   ├── hud-modifier-gesture.cs
│   │   │   │   ├── hud-modifier-gesture.h
│   │   │   │   ├── hud-modifier-gesture.test.c
│   │   │   │   ├── hud-modifier-monitor-win.cs
│   │   │   │   ├── hud-modifier-monitor-x11.c
│   │   │   │   ├── hud-modifier-monitor.m
│   │   │   │   └── hud-modifier-x11.test.py
│   │   │   ├── pool-retirement-live-fixture/   # 6 files
│   │   │   │   ├── README.md
│   │   │   │   ├── cron_work.py
│   │   │   │   ├── main.ts
│   │   │   │   ├── preload.ts
│   │   │   │   ├── serve.py
│   │   │   │   └── vitest.config.ts
│   │   │   ├── portal-session-live-fixture/   # 1 files
│   │   │   │   └── main.ts
│   │   │   ├── updater/   # 46 files
│   │   │   │   ├── app-installer-recovery.test.ts
│   │   │   │   ├── app-installer-strategy.test.ts
│   │   │   │   ├── app-installer.ts
│   │   │   │   ├── artifact.ts
│   │   │   │   ├── channel-artifact-lifetime.test.ts
│   │   │   │   ├── channel-native.test.ts
│   │   │   │   ├── channel-native.ts
│   │   │   │   ├── channel-protocol.ts
│   │   │   │   ├── channel-strategy.ts
│   │   │   │   ├── channel-windows-host.ts
│   │   │   │   ├── channel.test.ts
│   │   │   │   ├── channel.ts
│   │   │   │   ├── checkout-current-sha.test.ts
│   │   │   │   ├── checkout-handoff.test.ts
│   │   │   │   ├── checkout-legacy.test.ts
│   │   │   │   ├── checkout-ownership.test.ts
│   │   │   │   ├── checkout-source.test.ts
│   │   │   │   ├── checkout-source.ts
│   │   │   │   ├── checkout.ts
│   │   │   │   ├── commit-build.test.ts
│   │   │   │   ├── external.ts
│   │   │   │   ├── feed-config.test.ts
│   │   │   │   ├── feed-config.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── mac-client.test.ts
│   │   │   │   ├── mac-client.ts
│   │   │   │   ├── mac.test.ts
│   │   │   │   ├── mac.ts
│   │   │   │   ├── operation.test.ts
│   │   │   │   ├── operation.ts
│   │   │   │   ├── packaged-handoff.ts
│   │   │   │   ├── relaunch-isolation.test.ts
│   │   │   │   ├── relaunch-waiter-lifecycle.test.ts
│   │   │   │   ├── relaunch-waiter-resource.test.ts
│   │   │   │   ├── relaunch-waiter.ts
│   │   │   │   ├── relaunch-waiter.windows-live.test.ts
│   │   │   │   ├── relaunch.ts
│   │   │   │   ├── state-db-preflight.test.ts
│   │   │   │   ├── state-db-preflight.ts
│   │   │   │   ├── store-client.test.ts
│   │   │   │   ├── store-client.ts
│   │   │   │   ├── store.test.ts
│   │   │   │   ├── store.ts
│   │   │   │   ├── update-metrics.test.ts
│   │   │   │   ├── update-metrics.ts
│   │   │   │   └── updater.test.ts
│   │   │   ├── active-runtime-state.test.ts
│   │   │   ├── active-runtime-state.ts
│   │   │   ├── api-expected-404.test.ts
│   │   │   ├── api-expected-404.ts
│   │   │   ├── api-transport.test.ts
│   │   │   ├── api-transport.ts
│   │   │   ├── app-icon.test.ts
│   │   │   ├── app-icon.ts
│   │   │   ├── app-installer-file.test.ts
│   │   │   ├── app-installer-file.ts
│   │   │   ├── app-updater.ts
│   │   │   ├── app-version.test.ts
│   │   │   ├── app-version.ts
│   │   │   ├── appinstaller-checker.test.ts
│   │   │   ├── appinstaller-checker.ts
│   │   │   ├── application-menu-startup.test.ts
│   │   │   ├── application-menu-startup.ts
│   │   │   ├── backend-child.ts
│   │   │   ├── backend-claim.test.ts
│   │   │   ├── backend-claim.ts
│   │   │   ├── backend-command.test.ts
│   │   │   ├── backend-command.ts
│   │   │   ├── backend-connection-state.test.ts
│   │   │   ├── backend-connection-state.ts
│   │   │   ├── backend-dial-claim.test.ts
│   │   │   ├── backend-dial-claim.ts
│   │   │   ├── backend-discovery.test.ts
│   │   │   ├── backend-discovery.ts
│   │   │   ├── backend-env.test.ts
│   │   │   ├── backend-env.ts
│   │   │   ├── backend-exit-recovery.test.ts
│   │   │   ├── backend-exit-recovery.ts
│   │   │   ├── backend-exit.test.ts
│   │   │   ├── backend-health.test.ts
│   │   │   ├── backend-health.ts
│   │   │   ├── backend-ownership.test.ts
│   │   │   ├── backend-ownership.ts
│   │   │   ├── backend-probes-runtime.test.ts
│   │   │   ├── backend-probes.test.ts
│   │   │   ├── backend-probes.ts
│   │   │   ├── backend-ready.test.ts
│   │   │   ├── backend-ready.ts
│   │   │   ├── backend-recycle.test.ts
│   │   │   ├── backend-recycle.ts
│   │   │   ├── backend-release-gate.test.ts
│   │   │   ├── backend-release-gate.ts
│   │   │   ├── backend-resolution.test.ts
│   │   │   ├── backend-resolution.ts
│   │   │   ├── backend-serve-support.test.ts
│   │   │   ├── backend-serve-support.ts
│   │   │   ├── backend-spawn-env.test.ts
│   │   │   ├── backend-start-cancellation.ts
│   │   │   ├── backend-start-failure.test.ts
│   │   │   ├── backend-start-failure.ts
│   │   │   ├── backend-stop-overlap.test.ts
│   │   │   ├── bootstrap-failure-copy.ts
│   │   │   ├── bootstrap-platform.test.ts
│   │   │   ├── bootstrap-platform.ts
│   │   │   ├── bootstrap-quit.test.ts
│   │   │   ├── bootstrap-repair-guard.test.ts
│   │   │   ├── bootstrap-repair-guard.ts
│   │   │   ├── bootstrap-runner-git-binary.test.ts
│   │   │   ├── bootstrap-runner.test.ts
│   │   │   ├── bootstrap-runner.ts
│   │   │   ├── bootstrap-state.test.ts
│   │   │   ├── bootstrap-state.ts
│   │   │   ├── browser-windows.test.ts
│   │   │   ├── browser-windows.ts
│   │   │   ├── bundle-skew.test.ts
│   │   │   ├── bundle-skew.ts
│   │   │   ├── bundle-swap.test.ts
│   │   │   ├── bundle-swap.ts
│   │   │   ├── channel-build-version.test.ts
│   │   │   ├── chat-onboarding-window.ts
│   │   │   ├── cli-provision.test.ts
│   │   │   ├── cli-provision.ts
│   │   │   ├── close-stop-kill.test.ts
│   │   │   ├── close-stop-kill.ts
│   │   │   ├── cloud-boot-cascade.test.ts
│   │   │   ├── cloud-boot-cascade.ts
│   │   │   ├── cloud-discovery.test.ts
│   │   │   ├── cloud-discovery.ts
│   │   │   ├── cloud-session-recovery.test.ts
│   │   │   ├── cloud-session-recovery.ts
│   │   │   ├── command-screenshot-capture.test.ts
│   │   │   ├── command-screenshot-capture.ts
│   │   │   ├── command-screenshot-monitor.test.ts
│   │   │   ├── command-screenshot-monitor.ts
│   │   │   ├── command-screenshot-types.ts
│   │   │   ├── command-screenshot.ts
│   │   │   ├── composer-image-name.test.ts
│   │   │   ├── composer-image-name.ts
│   │   │   ├── composer-paste.test.ts
│   │   │   ├── composer-paste.ts
│   │   │   ├── connection-apply.test.ts
│   │   │   ├── connection-apply.ts
│   │   │   ├── connection-caches.test.ts
│   │   │   ├── connection-caches.ts
│   │   │   ├── connection-config-apply.test.ts
│   │   │   ├── connection-config-apply.ts
│   │   │   ├── connection-config.test.ts
│   │   │   ├── connection-config.ts
│   │   │   ├── connection-registry.test.ts
│   │   │   ├── connection-registry.ts
│   │   │   ├── connection-route-identity.ts
│   │   │   ├── connection-window-state.test.ts
│   │   │   ├── connection-window-state.ts
│   │   │   ├── crash-forensics.test.ts
│   │   │   ├── crash-forensics.ts
│   │   │   ├── dashboard-token.test.ts
│   │   │   ├── dashboard-token.ts
│   │   │   ├── dashboard-web-dist.test.ts
│   │   │   ├── dashboard-web-dist.ts
│   │   │   ├── data-paths.d.mts
│   │   │   ├── data-paths.mjs
│   │   │   ├── data-paths.test.ts
│   │   │   ├── data-paths.ts
│   │   │   ├── desktop-boot-preference.test.ts
│   │   │   ├── desktop-boot-preference.ts
│   │   │   ├── desktop-electron-pin.test.ts
│   │   │   ├── desktop-installation.test.ts
│   │   │   ├── desktop-installation.ts
│   │   │   ├── desktop-log-line.test.ts
│   │   │   ├── desktop-log-line.ts
│   │   │   ├── desktop-plugin-install.test.ts
│   │   │   ├── desktop-plugin-install.ts
│   │   │   ├── desktop-plugin-remove.test.ts
│   │   │   ├── desktop-plugin-remove.ts
│   │   │   ├── desktop-plugins-root.test.ts
│   │   │   ├── desktop-plugins-root.ts
│   │   │   ├── desktop-profile-mutation.test.ts
│   │   │   ├── desktop-profile-preload.test.ts
│   │   │   ├── desktop-profile.test.ts
│   │   │   ├── desktop-profile.ts
│   │   │   ├── desktop-remote-route.test.ts
│   │   │   ├── desktop-remote-route.ts
│   │   │   ├── desktop-shared-metrics.test.ts
│   │   │   ├── desktop-shared-metrics.ts
│   │   │   ├── desktop-uninstall-ipc.test.ts
│   │   │   ├── desktop-uninstall.test.ts
│   │   │   ├── desktop-uninstall.ts
│   │   │   ├── dev-cdp.test.ts
│   │   │   ├── dev-cdp.ts
│   │   │   ├── dock-launch-order.test.ts
│   │   │   ├── dock-launch-order.ts
│   │   │   ├── embed-host.test.ts
│   │   │   ├── embed-host.ts
│   │   │   ├── embed-referer.ts
│   │   │   ├── entitlements.mac.inherit.plist
│   │   │   ├── entitlements.mac.plist
│   │   │   ├── entry.ts
│   │   │   ├── event-dedupe.test.ts
│   │   │   ├── event-dedupe.ts
│   │   │   ├── external-open.test.ts
│   │   │   ├── external-open.ts
│   │   │   ├── external-terminal.test.ts
│   │   │   ├── external-terminal.ts
│   │   │   ├── f12-shortcut.test.ts
│   │   │   ├── f12-shortcut.ts
│   │   │   ├── favicon.test.ts
│   │   │   ├── favicon.ts
│   │   │   ├── feature-flags.test.ts
│   │   │   ├── feature-flags.ts
│   │   │   ├── fetch-json-oauth-session.test.ts
│   │   │   ├── find-in-page-native.test.mjs
│   │   │   ├── find-in-page.test.ts
│   │   │   ├── find-in-page.ts
│   │   │   ├── first-run-setup-gate.test.ts
│   │   │   ├── first-run-setup-gate.ts
│   │   │   ├── first-run-setup-main-process.test.ts
│   │   │   ├── fs-ipc.test.ts
│   │   │   ├── fs-ipc.ts
│   │   │   ├── fs-read-dir.test.ts
│   │   │   ├── fs-read-dir.ts
│   │   │   ├── gateway-file-download-transport.test.ts
│   │   │   ├── gateway-file-download-transport.ts
│   │   │   ├── gateway-file-download.fs.test.ts
│   │   │   ├── gateway-file-download.test.ts
│   │   │   ├── gateway-file-download.ts
│   │   │   ├── gateway-stop-before-update.test.ts
│   │   │   ├── gateway-stop-before-update.ts
│   │   │   ├── gateway-version.test.ts
│   │   │   ├── gateway-version.ts
│   │   │   ├── gateway-ws-probe.test.ts
│   │   │   ├── gateway-ws-probe.ts
│   │   │   ├── get-windows.d.ts
│   │   │   ├── git-binary-candidates.test.ts
│   │   │   ├── git-binary-candidates.ts
│   │   │   ├── git-ipc.ts
│   │   │   ├── git-repo-scan.test.ts
│   │   │   ├── git-repo-scan.ts
│   │   │   ├── git-review-ops.test.ts
│   │   │   ├── git-review-ops.ts
│   │   │   ├── git-root.test.ts
│   │   │   ├── git-root.ts
│   │   │   ├── git-worktree-ops.test.ts
│   │   │   ├── git-worktree-ops.ts
│   │   │   ├── guest-onboarding.ts
│   │   │   ├── handoff-result.test.ts
│   │   │   ├── handoff-result.ts
│   │   │   ├── hardening.test.ts
│   │   │   ├── hardening.ts
│   │   │   ├── host-backend-attach.ts
│   │   │   ├── host-backend-singleton.test.ts
│   │   │   ├── host-backend-singleton.ts
│   │   │   ├── host-published-token.test.ts
│   │   │   ├── host-published-token.ts
│   │   │   ├── host-spawn-gate.ts
│   │   │   ├── hub-iframe-policy.ts
│   │   │   ├── hud-close.test.ts
│   │   │   ├── hud-close.ts
│   │   │   ├── hud-cursor.test.ts
│   │   │   ├── hud-cursor.ts
│   │   │   ├── hud-drag.test.ts
│   │   │   ├── hud-drag.ts
│   │   │   ├── hud-game-overlay.test.ts
│   │   │   ├── hud-game-overlay.ts
│   │   │   ├── hud-geometry.test.ts
│   │   │   ├── hud-geometry.ts
│   │   │   ├── hud-hyprland.test.ts
│   │   │   ├── hud-hyprland.ts
│   │   │   ├── hud-ipc.ts
│   │   │   ├── hud-modifier-monitor.test.ts
│   │   │   ├── hud-modifier-monitor.ts
│   │   │   ├── hud-modifier-native.test.ts
│   │   │   ├── hud-modifier-types.ts
│   │   │   ├── hud-modifier.test.ts
│   │   │   ├── hud-modifier.ts
│   │   │   ├── hud-overlay.test.ts
│   │   │   ├── hud-overlay.ts
│   │   │   ├── hud-snap-shortcut.test.ts
│   │   │   ├── hud-snap-shortcut.ts
│   │   │   ├── hud-snap.test.ts
│   │   │   ├── hud-snap.ts
│   │   │   ├── hud-url.test.ts
│   │   │   ├── hud-url.ts
│   │   │   ├── hud-windowing.test.ts
│   │   │   ├── hud-windowing.ts
│   │   │   ├── hyprland.test.ts
│   │   │   ├── hyprland.ts
│   │   │   ├── install-stamp.ts
│   │   │   ├── launch-profile.test.ts
│   │   │   ├── launch-profile.ts
│   │   │   ├── link-metadata.ts
│   │   │   ├── link-title-curl.test.ts
│   │   │   ├── link-title-curl.ts
│   │   │   ├── link-title-url.test.ts
│   │   │   ├── link-title-url.ts
│   │   │   ├── link-title-wall.test.ts
│   │   │   ├── link-title-wall.ts
│   │   │   ├── link-title-window.test.ts
│   │   │   ├── link-title-window.ts
│   │   │   ├── linux-crash-diagnostics.test.ts
│   │   │   ├── linux-crash-diagnostics.ts
│   │   │   ├── linux-gpu-fallback.test.ts
│   │   │   ├── linux-gpu-fallback.ts
│   │   │   ├── linux-launcher-ready.test.ts
│   │   │   ├── linux-launcher-ready.ts
│   │   │   ├── linux-nvidia-egl-fallback.test.ts
│   │   │   ├── linux-nvidia-egl-fallback.ts
│   │   │   ├── local-backend-lifecycle.test.ts
│   │   │   ├── local-backend-lifecycle.ts
│   │   │   ├── local-filesystem-path.test.ts
│   │   │   ├── local-filesystem-path.ts
│   │   │   ├── local-read-path.test.ts
│   │   │   ├── local-read-path.ts
│   │   │   ├── local-skin.test.ts
│   │   │   ├── local-skin.ts
│   │   │   ├── log-rotation.test.ts
│   │   │   ├── log-rotation.ts
│   │   │   ├── mac-usage-strings.test.ts
│   │   │   ├── machine-profile.test.ts
│   │   │   ├── machine-profile.ts
│   │   │   ├── main-process-lag-watchdog.test.ts
│   │   │   ├── main-process-lag-watchdog.ts
│   │   │   ├── main-window-lifecycle.test.ts
│   │   │   ├── main-window-lifecycle.ts
│   │   │   ├── main.ts
│   │   │   ├── managed-ssh-update.test.ts
│   │   │   ├── managed-ssh-update.ts
│   │   │   ├── mcp-oauth-callback-ipc.test.ts
│   │   │   ├── mcp-oauth-callback-ipc.ts
│   │   │   ├── media-capture-permission.test.ts
│   │   │   ├── media-capture-permission.ts
│   │   │   ├── media-protocol.test.ts
│   │   │   ├── media-protocol.ts
│   │   │   ├── media-range.test.ts
│   │   │   ├── media-range.ts
│   │   │   ├── minimize-to-tray.test.ts
│   │   │   ├── minimize-to-tray.ts
│   │   │   ├── native-access-token.test.ts
│   │   │   ├── native-access-token.ts
│   │   │   ├── native-auth-decisions.test.ts
│   │   │   ├── native-auth-decisions.ts
│   │   │   ├── native-gesture-monitor.ts
│   │   │   ├── native-oauth-login.test.ts
│   │   │   ├── native-oauth-login.ts
│   │   │   ├── native-oauth.test.ts
│   │   │   ├── native-oauth.ts
│   │   │   ├── native-token-store.test.ts
│   │   │   ├── native-token-store.ts
│   │   │   ├── no-console-git.test.ts
│   │   │   ├── no-console-git.ts
│   │   │   ├── notification-actions.test.ts
│   │   │   ├── notification-actions.ts
│   │   │   ├── notification-ipc.test.ts
│   │   │   ├── notification-ipc.ts
│   │   │   ├── notification-linux.test.ts
│   │   │   ├── notification-linux.ts
│   │   │   ├── notification-registry.test.ts
│   │   │   ├── notification-registry.ts
│   │   │   ├── notification-types.ts
│   │   │   ├── oauth-auth-recovery.integration.test.ts
│   │   │   ├── oauth-navigation.test.ts
│   │   │   ├── oauth-navigation.ts
│   │   │   ├── oauth-net-request.test.ts
│   │   │   ├── oauth-net-request.ts
│   │   │   ├── oauth-partition.test.ts
│   │   │   ├── oauth-partition.ts
│   │   │   ├── oauth-rest-request.test.ts
│   │   │   ├── oauth-rest-request.ts
│   │   │   ├── oauth-session-response.ts
│   │   │   ├── open-missing-file.test.ts
│   │   │   ├── package-process-reap.test.ts
│   │   │   ├── package-process-reap.ts
│   │   │   ├── parent-process-identity.test.ts
│   │   │   ├── parent-process-identity.ts
│   │   │   ├── payload-backend.test.ts
│   │   │   ├── payload-backend.ts
│   │   │   ├── pet-overlay-ipc.ts
│   │   │   ├── pet-overlay.test.ts
│   │   │   ├── pet-overlay.ts
│   │   │   ├── plugin-profile-routes.test.ts
│   │   │   ├── plugin-profile-routes.ts
│   │   │   ├── pool-child-exit.test.ts
│   │   │   ├── pool-limits.test.ts
│   │   │   ├── pool-limits.ts
│   │   │   ├── pool-reclamation.test.ts
│   │   │   ├── pool-retire-http.ts
│   │   │   ├── pool-retire.test.ts
│   │   │   ├── pool-retire.ts
│   │   │   ├── pool-retirement-live.test.ts
│   │   │   ├── pool-spawn-coordinator.test.ts
│   │   │   ├── pool-spawn-coordinator.ts
│   │   │   ├── pool-stop.test.ts
│   │   │   ├── pool-stop.ts
│   │   │   ├── pool-touch-scope.test.ts
│   │   │   ├── pool-touch-scope.ts
│   │   │   ├── portal-cookies.test.ts
│   │   │   ├── portal-cookies.ts
│   │   │   ├── portal-session-live.test.ts
│   │   │   ├── portal-session.test.ts
│   │   │   ├── portal-session.ts
│   │   │   ├── power-resume-remote-revalidation.test.ts
│   │   │   ├── power-save.test.ts
│   │   │   ├── power-save.ts
│   │   │   ├── pre-update-backup-config.test.ts
│   │   │   ├── pre-update-backup-config.ts
│   │   │   ├── preload-external-open.test.ts
│   │   │   ├── preload-flags.test.ts
│   │   │   ├── preload-local-skin.test.ts
│   │   │   ├── preload.ts
│   │   │   ├── preview-capture.test.ts
│   │   │   ├── preview-capture.ts
│   │   │   ├── preview-file-watch.test.ts
│   │   │   ├── preview-file-watch.ts
│   │   │   ├── preview-guest-escape.test.ts
│   │   │   ├── preview-guest-escape.ts
│   │   │   ├── preview-guest-offscreen.test.ts
│   │   │   ├── preview-guest-offscreen.ts
│   │   │   ├── preview-guest-preload-entry.ts
│   │   │   ├── preview-guest-preload.test.ts
│   │   │   ├── preview-guest-preload.ts
│   │   │   ├── preview-reach.e2e.mts
│   │   │   ├── preview-reach.test.ts
│   │   │   ├── preview-reach.ts
│   │   │   ├── preview-url-target.test.ts
│   │   │   ├── preview-url-target.ts
│   │   │   ├── primary-backend-cancellation.test.ts
│   │   │   ├── primary-backend-startup.test.ts
│   │   │   ├── primary-backend-startup.ts
│   │   │   ├── primary-connection-rehome.ts
│   │   │   ├── primary-profile-pin.test.ts
│   │   │   ├── primary-profile-pin.ts
│   │   │   ├── product-identity.test.ts
│   │   │   ├── product-identity.ts
│   │   │   ├── profile-delete-routing.test.ts
│   │   │   ├── profile-delete-routing.ts
│   │   │   ├── profile-id-guard.ts
│   │   │   ├── profile-migration.test.ts
│   │   │   ├── profile-migration.ts
│   │   │   ├── profile-rename-routing.test.ts
│   │   │   ├── profile-rename-routing.ts
│   │   │   ├── profile-session-routing.test.ts
│   │   │   ├── profile-session-routing.ts
│   │   │   ├── quick-entry.test.ts
│   │   │   ├── quick-entry.ts
│   │   │   ├── quit-finalization.test.ts
│   │   │   ├── quit-finalization.ts
│   │   │   ├── quit-guard.test.ts
│   │   │   ├── quit-guard.ts
│   │   │   ├── quit-teardown.test.ts
│   │   │   ├── quit-teardown.ts
│   │   │   ├── registry-primary-profile-scope.test.ts
│   │   │   ├── remote-lifecycle-spawn.test.ts
│   │   │   ├── remote-lifecycle.test.ts
│   │   │   ├── remote-lifecycle.ts
│   │   │   ├── remote-liveness.test.ts
│   │   │   ├── remote-liveness.ts
│   │   │   ├── remote-oauth-ticket.test.ts
│   │   │   ├── remote-oauth-ticket.ts
│   │   │   ├── remote-owner-cache.test.ts
│   │   │   ├── remote-owner-cache.ts
│   │   │   ├── remote-reauth-latch.test.ts
│   │   │   ├── remote-session-cookies.test.ts
│   │   │   ├── remote-session-cookies.ts
│   │   │   ├── remote-ws-headers.test.ts
│   │   │   ├── remote-ws-headers.ts
│   │   │   ├── renderer-accessibility.test.ts
│   │   │   ├── renderer-accessibility.ts
│   │   │   ├── renderer-bundle.test.ts
│   │   │   ├── renderer-bundle.ts
│   │   │   ├── renderer-crash-metrics.test.ts
│   │   │   ├── renderer-crash-metrics.ts
│   │   │   ├── renderer-heap-flags.test.ts
│   │   │   ├── renderer-heap-flags.ts
│   │   │   ├── renderer-load-error-page.test.ts
│   │   │   ├── renderer-load-error-page.ts
│   │   │   ├── renderer-log.test.ts
│   │   │   ├── renderer-log.ts
│   │   │   ├── renderer-manifest.test.ts
│   │   │   ├── roster-source-fetch.test.ts
│   │   │   ├── roster-source-fetch.ts
│   │   │   ├── roster-source-status.test.ts
│   │   │   ├── roster-source-status.ts
│   │   │   ├── secret-storage-policy.test.ts
│   │   │   ├── secret-storage-policy.ts
│   │   │   ├── select-paths-dialog.test.ts
│   │   │   ├── select-paths-dialog.ts
│   │   │   ├── select-runnable-binary.test.ts
│   │   │   ├── select-runnable-binary.ts
│   │   │   ├── semver.d.cts
│   │   │   ├── session-windows.test.ts
│   │   │   ├── session-windows.ts
│   │   │   ├── shell-path.test.ts
│   │   │   ├── shell-path.ts
│   │   │   ├── singleton-lock.test.ts
│   │   │   ├── singleton-lock.ts
│   │   │   ├── source-backend.test.ts
│   │   │   ├── source-backend.ts
│   │   │   ├── source-python.test.ts
│   │   │   ├── source-python.ts
│   │   │   ├── spawn-helper-perms.test.ts
│   │   │   ├── spawn-helper-perms.ts
│   │   │   ├── ssh-binary.test.ts
│   │   │   ├── ssh-binary.ts
│   │   │   ├── ssh-bootstrap-coordinator.test.ts
│   │   │   ├── ssh-bootstrap-coordinator.ts
│   │   │   ├── ssh-config.test.ts
│   │   │   ├── ssh-config.ts
│   │   │   ├── ssh-connection.test.ts
│   │   │   ├── ssh-connection.ts
│   │   │   ├── ssh-control-master-holders.test.ts
│   │   │   ├── ssh-control-master-holders.ts
│   │   │   ├── ssh-isolated-keepalive.test.ts
│   │   │   ├── ssh-isolated-keepalive.ts
│   │   │   ├── ssh-teardown.test.ts
│   │   │   ├── ssh-teardown.ts
│   │   │   ├── startup-latency-ipc.test.ts
│   │   │   ├── startup-latency-ipc.ts
│   │   │   ├── stream-throttle.test.ts
│   │   │   ├── stream-throttle.ts
│   │   │   ├── system-ca.test.ts
│   │   │   ├── system-ca.ts
│   │   │   ├── terminal-ipc.test.ts
│   │   │   ├── terminal-ipc.ts
│   │   │   ├── terminal-lc-ctype.test.ts
│   │   │   ├── terminal-output-gate.test.ts
│   │   │   ├── terminal-output-gate.ts
│   │   │   ├── terminal-pty-dispose.test.ts
│   │   │   ├── titlebar-overlay-width.test.ts
│   │   │   ├── titlebar-overlay-width.ts
│   │   │   ├── translucency.test.ts
│   │   │   ├── translucency.ts
│   │   │   ├── tray-host.test.ts
│   │   │   ├── tray-host.ts
│   │   │   ├── update-api-proxy.test.ts
│   │   │   ├── update-api-proxy.ts
│   │   │   ├── update-gate-cancellation.test.ts
│   │   │   ├── update-gate.test.ts
│   │   │   ├── update-gate.ts
│   │   │   ├── update-handoff-marker.test.ts
│   │   │   ├── update-marker.test.ts
│   │   │   ├── update-marker.ts
│   │   │   ├── update-order.test.ts
│   │   │   ├── update-order.ts
│   │   │   ├── update-prerequisites.test.ts
│   │   │   ├── updater-process.test.ts
│   │   │   ├── updater-process.ts
│   │   │   ├── user-launcher-install.test.ts
│   │   │   ├── venv-holder-select.test.ts
│   │   │   ├── venv-holder-select.ts
│   │   │   ├── vscode-marketplace.test.ts
│   │   │   ├── vscode-marketplace.ts
│   │   │   ├── wake-indicator-window.ts
│   │   │   ├── wake-indicator.test.ts
│   │   │   ├── wake-indicator.ts
│   │   │   ├── watch-storm-breaker.test.ts
│   │   │   ├── watch-storm-breaker.ts
│   │   │   ├── web-text-decoder.test.ts
│   │   │   ├── web-text-decoder.ts
│   │   │   ├── window-accelerator.test.ts
│   │   │   ├── window-accelerator.ts
│   │   │   ├── window-below.test.ts
│   │   │   ├── window-below.ts
│   │   │   ├── window-chrome-events.test.ts
│   │   │   ├── window-chrome-events.ts
│   │   │   ├── window-connection-route.test.ts
│   │   │   ├── window-connection-route.ts
│   │   │   ├── window-controls.test.ts
│   │   │   ├── window-controls.ts
│   │   │   ├── window-focus-policy.test.ts
│   │   │   ├── window-focus-policy.ts
│   │   │   ├── window-growth.ts
│   │   │   ├── window-menu.test.ts
│   │   │   ├── window-menu.ts
│   │   │   ├── window-open-policy.test.ts
│   │   │   ├── window-open-policy.ts
│   │   │   ├── window-renderer-lifecycle.test.ts
│   │   │   ├── window-renderer-lifecycle.ts
│   │   │   ├── window-reveal.test.ts
│   │   │   ├── window-reveal.ts
│   │   │   ├── window-state.test.ts
│   │   │   ├── window-state.ts
│   │   │   ├── windows-child-options.test.ts
│   │   │   ├── windows-child-options.ts
│   │   │   ├── windows-minerva-path.test.ts
│   │   │   ├── windows-minerva-path.ts
│   │   │   ├── windows-msys-bash-env.test.ts
│   │   │   ├── windows-msys-bash-env.ts
│   │   │   ├── windows-remote-lifecycle.test.ts
│   │   │   ├── windows-remote-lifecycle.ts
│   │   │   ├── windows-sandbox-fallback.test.ts
│   │   │   ├── windows-sandbox-fallback.ts
│   │   │   ├── windows-stack-cookie-fallback.test.ts
│   │   │   ├── windows-stack-cookie-fallback.ts
│   │   │   ├── windows-user-env.test.ts
│   │   │   ├── windows-user-env.ts
│   │   │   ├── workspace-cwd.test.ts
│   │   │   ├── workspace-cwd.ts
│   │   │   ├── wsl-clipboard-image.test.ts
│   │   │   ├── wsl-clipboard-image.ts
│   │   │   ├── wsl-clipboard-script.ts
│   │   │   ├── wsl-path-bridge-profile.test.ts
│   │   │   ├── wsl-path-bridge.test.ts
│   │   │   ├── wsl-path-bridge.ts
│   │   │   ├── wslg-launch-process.test.ts
│   │   │   ├── wslg-launch-process.ts
│   │   │   ├── wslg-launch.test.ts
│   │   │   ├── wslg-launch.ts
│   │   │   ├── zoom.test.ts
│   │   │   └── zoom.ts
│   │   ├── packaging/   # 2 files
│   │   │   ├── dmg-volume.icns
│   │   │   └── minerva-dmg-2b.tiff
│   │   ├── pr-assets/   # 2 files
│   │   │   ├── profile-launch-menu.png
│   │   │   └── session-source-folders.png
│   │   ├── public/   # 14 files, 2 dirs
│   │   │   ├── ds-assets/   # 1 files
│   │   │   │   └── filler-bg0.jpg
│   │   │   ├── hermes-frames/   # 8 files
│   │   │   │   ├── hermes-frame-0.png
│   │   │   │   ├── hermes-frame-1.png
│   │   │   │   ├── hermes-frame-2.png
│   │   │   │   ├── hermes-frame-3.png
│   │   │   │   ├── hermes-frame-4.png
│   │   │   │   ├── hermes-frame-5.png
│   │   │   │   ├── hermes-frame-6.png
│   │   │   │   └── hermes-frame-7.png
│   │   │   ├── apple-touch-icon.png
│   │   │   ├── hermes-sprite.png
│   │   │   ├── hermes.png
│   │   │   ├── nous-girl-dark.png
│   │   │   └── nous-girl.png
│   │   ├── scripts/   # 155 files, 1 dirs
│   │   │   ├── perf/   # 26 files, 2 dirs
│   │   │   │   ├── lib/   # 4 files
│   │   │   │   │   ├── baseline.mjs
│   │   │   │   │   ├── cdp.mjs
│   │   │   │   │   ├── launch.mjs
│   │   │   │   │   └── stats.mjs
│   │   │   │   ├── scenarios/   # 16 files
│   │   │   │   │   ├── cold-start.mjs
│   │   │   │   │   ├── first-token.mjs
│   │   │   │   │   ├── idle-cost.mjs
│   │   │   │   │   ├── index.mjs
│   │   │   │   │   ├── keystroke.mjs
│   │   │   │   │   ├── live-window.mjs
│   │   │   │   │   ├── multitab.mjs
│   │   │   │   │   ├── profile-switch.mjs
│   │   │   │   │   ├── render-churn.mjs
│   │   │   │   │   ├── right-pane.mjs
│   │   │   │   │   ├── session-load.mjs
│   │   │   │   │   ├── session-switch.mjs
│   │   │   │   │   ├── stream-history.mjs
│   │   │   │   │   ├── stream.mjs
│   │   │   │   │   ├── submit.mjs
│   │   │   │   │   └── transcript.mjs
│   │   │   │   ├── README.md
│   │   │   │   ├── baseline.json
│   │   │   │   ├── gateway_attach_bench.py
│   │   │   │   ├── image-attach-bench.mjs
│   │   │   │   ├── run.mjs
│   │   │   │   └── serve.mjs
│   │   │   ├── .gitignore
│   │   │   ├── after-extract.mjs
│   │   │   ├── after-extract.test.mjs
│   │   │   ├── after-pack-digests.test.mjs
│   │   │   ├── after-pack-toolchain.test.mjs
│   │   │   ├── after-pack.mjs
│   │   │   ├── after-pack.test.mjs
│   │   │   ├── assert-dist-built.mjs
│   │   │   ├── assert-dist-built.test.mjs
│   │   │   ├── assert-root-install.mjs
│   │   │   ├── assert-root-install.test.mjs
│   │   │   ├── audit-bundle-arch.mjs
│   │   │   ├── audit-bundle-arch.test.mjs
│   │   │   ├── backend-ready-artifact.mjs
│   │   │   ├── backend-ready-artifact.test.mjs
│   │   │   ├── batch-sign-binaries.mjs
│   │   │   ├── batch-sign-binaries.test.mjs
│   │   │   ├── before-build.mjs
│   │   │   ├── before-pack.mjs
│   │   │   ├── before-pack.test.mjs
│   │   │   ├── build-command-screenshot-monitor.mjs
│   │   │   ├── build-command-screenshot-monitor.test.mjs
│   │   │   ├── build-hud-modifier-monitor.mjs
│   │   │   ├── build.mjs
│   │   │   ├── build.test.mjs
│   │   │   ├── bundle-electron-main.mjs
│   │   │   ├── bundle-electron-main.test.mjs
│   │   │   ├── bundle-env.d.mts
│   │   │   ├── bundle-env.mjs
│   │   │   ├── bundle-env.test.mjs
│   │   │   ├── check-chunks-parse.mjs
│   │   │   ├── cli-launchers.test.mjs
│   │   │   ├── click-session-helpers.mjs
│   │   │   ├── click-session-helpers.test.mjs
│   │   │   ├── click-session.mjs
│   │   │   ├── commit-bundles.windows.test.mjs
│   │   │   ├── commit-stamp-identity.test.mjs
│   │   │   ├── connector-rehearsal.mjs
│   │   │   ├── desktop-update-ui.test.mjs
│   │   │   ├── dev-no-hmr.mjs
│   │   │   ├── diag-code-live.mjs
│   │   │   ├── diag-drag-churn.mjs
│   │   │   ├── diag-drag-trace.mjs
│   │   │   ├── diag-jump.mjs
│   │   │   ├── diag-key-latency.mjs
│   │   │   ├── diag-live-state.mjs
│   │   │   ├── diag-overlay-ab.mjs
│   │   │   ├── diag-overlay-churn.mjs
│   │   │   ├── diag-overlay-full.mjs
│   │   │   ├── diag-overlay-sweep.mjs
│   │   │   ├── diag-real-loop.mjs
│   │   │   ├── diag-ro-storm.mjs
│   │   │   ├── diag-scroll-reset.mjs
│   │   │   ├── diag-sidebar-dom.mjs
│   │   │   ├── diag-switch-autopsy.mjs
│   │   │   ├── diag-switch-trace.mjs
│   │   │   ├── dmgbuild-diagnostics.cjs
│   │   │   ├── dmgbuild-diagnostics.test.mjs
│   │   │   ├── eval.mjs
│   │   │   ├── gen-msix-manifest.mjs
│   │   │   ├── gen-share-codes.ts
│   │   │   ├── i18n-keys.mjs
│   │   │   ├── i18n-keys.test.mjs
│   │   │   ├── live-drive.mjs
│   │   │   ├── local-pack-publish.test.mjs
│   │   │   ├── mac-icon.cjs
│   │   │   ├── mac-icon.test.mjs
│   │   │   ├── mac-sign.mjs
│   │   │   ├── mac-sign.test.mjs
│   │   │   ├── macos-sysroot-native.test.mjs
│   │   │   ├── macos-sysroot.mjs
│   │   │   ├── macos-sysroot.test.mjs
│   │   │   ├── msix-manifest-roundtrip.test.mjs
│   │   │   ├── msix-shared.test.mjs
│   │   │   ├── native-quad.test.mjs
│   │   │   ├── notarize-artifact.mjs
│   │   │   ├── notarize.mjs
│   │   │   ├── osx-sign-inputs.test.mjs
│   │   │   ├── patch-electron-builder-mac-binary.mjs
│   │   │   ├── payload-digests.mjs
│   │   │   ├── payload-sign-cache.mjs
│   │   │   ├── payload-sign-cache.test.mjs
│   │   │   ├── prepare-dmgbuild.mjs
│   │   │   ├── prepare-dmgbuild.test.mjs
│   │   │   ├── prepare-packaging-tools.mjs
│   │   │   ├── prepare_dmgbuild.py
│   │   │   ├── prepared-native-deps.mjs
│   │   │   ├── prepared-native-deps.test.mjs
│   │   │   ├── prepared-packaging.mjs
│   │   │   ├── prepared-packaging.test.mjs
│   │   │   ├── prepared-windows-tools.test.mjs
│   │   │   ├── probe-command-palette.mjs
│   │   │   ├── probe-model-picker.mjs
│   │   │   ├── probe-prepared-native.mjs
│   │   │   ├── probe-prepared-native.test.mjs
│   │   │   ├── probe-renderer.mjs
│   │   │   ├── probe-thread.mjs
│   │   │   ├── profile-model-picker.mjs
│   │   │   ├── profile-typing-lag.md
│   │   │   ├── reload-renderer.mjs
│   │   │   ├── reload.mjs
│   │   │   ├── run-electron-builder.mjs
│   │   │   ├── run-electron-builder.test.mjs
│   │   │   ├── run-short-session-hang-repro.mjs
│   │   │   ├── sanitize-pe-signatures.mjs
│   │   │   ├── sanitize-pe-signatures.test.mjs
│   │   │   ├── set-exe-identity.mjs
│   │   │   ├── set-exe-identity.test.mjs
│   │   │   ├── side-by-side-launchers.test.mjs
│   │   │   ├── side-by-side.windows.test.mjs
│   │   │   ├── sign-msix.mjs
│   │   │   ├── sign-msix.test.mjs
│   │   │   ├── sign-nested-chromium.mjs
│   │   │   ├── sign-nested-chromium.test.mjs
│   │   │   ├── sign-wheel-zips.mjs
│   │   │   ├── sign-wheel-zips.test.mjs
│   │   │   ├── signing-resources.test.mjs
│   │   │   ├── stage-native-deps.mjs
│   │   │   ├── stage-native-deps.test.mjs
│   │   │   ├── store-package-version.test.mjs
│   │   │   ├── test-desktop.mjs
│   │   │   ├── update-relaunch-waiter.ps1
│   │   │   ├── utils.mjs
│   │   │   ├── verify-side-by-side-macos.mjs
│   │   │   ├── verify-signed-payloads.ps1
│   │   │   ├── windows-bundle-tools.mjs
│   │   │   ├── windows-bundle-tools.test.mjs
│   │   │   ├── write-build-stamp.mjs
│   │   │   └── write-build-stamp.test.mjs
│   │   ├── src/   # 2780 files, 16 dirs
│   │   │   ├── api/   # 22 files
│   │   │   │   ├── client.ts
│   │   │   │   ├── config-route-binding.test.ts
│   │   │   │   ├── config.ts
│   │   │   │   ├── cron.ts
│   │   │   │   ├── feeds.ts
│   │   │   │   ├── goals.ts
│   │   │   │   ├── leads.ts
│   │   │   │   ├── local-models-owner.test.ts
│   │   │   │   ├── local-models.ts
│   │   │   │   ├── mcp.ts
│   │   │   │   ├── messaging.ts
│   │   │   │   ├── models.ts
│   │   │   │   ├── plugins.test.ts
│   │   │   │   ├── plugins.ts
│   │   │   │   ├── prds.ts
│   │   │   │   ├── profiles.ts
│   │   │   │   ├── session-transcript-paging.test.ts
│   │   │   │   ├── sessions.test.ts
│   │   │   │   ├── sessions.ts
│   │   │   │   ├── skills.ts
│   │   │   │   ├── system.ts
│   │   │   │   └── toolsets.ts
│   │   │   ├── app/   # 1050 files, 27 dirs
│   │   │   │   ├── agents/   # 1 files
│   │   │   │   │   └── index.tsx
│   │   │   │   ├── artifacts/   # 4 files
│   │   │   │   │   ├── artifact-utils.ts
│   │   │   │   │   ├── index.test.ts
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── remote-open.test.tsx
│   │   │   │   ├── capabilities/   # 73 files, 5 dirs
│   │   │   │   │   ├── connectors/   # 40 files, 1 dirs
│   │   │   │   │   │   ├── data/   # 10 files
│   │   │   │   │   │   │   ├── account-operations.ts
│   │   │   │   │   │   │   ├── deep-link.ts
│   │   │   │   │   │   │   ├── join.ts
│   │   │   │   │   │   │   ├── keys.ts
│   │   │   │   │   │   │   ├── mutations.ts
│   │   │   │   │   │   │   ├── persist.ts
│   │   │   │   │   │   │   ├── portal.ts
│   │   │   │   │   │   │   ├── prefetch.ts
│   │   │   │   │   │   │   ├── queries.ts
│   │   │   │   │   │   │   └── rpc.ts
│   │   │   │   │   │   ├── add-dialog.tsx
│   │   │   │   │   │   ├── add-server-draft.ts
│   │   │   │   │   │   ├── add-server-form.tsx
│   │   │   │   │   │   ├── catalog-mark.tsx
│   │   │   │   │   │   ├── category-picker.tsx
│   │   │   │   │   │   ├── connect-element.tsx
│   │   │   │   │   │   ├── connector-dialog.tsx
│   │   │   │   │   │   ├── connector-kind.ts
│   │   │   │   │   │   ├── connector-row-card.tsx
│   │   │   │   │   │   ├── connectors-directory.tsx
│   │   │   │   │   │   ├── connectors-tab.tsx
│   │   │   │   │   │   ├── derive-page.ts
│   │   │   │   │   │   ├── derive-tools.ts
│   │   │   │   │   │   ├── derive.ts
│   │   │   │   │   │   ├── dialog-menu.tsx
│   │   │   │   │   │   ├── hint-vocabulary.ts
│   │   │   │   │   │   ├── hosted-dialog.tsx
│   │   │   │   │   │   ├── local-dialog.tsx
│   │   │   │   │   │   ├── local-server-control.tsx
│   │   │   │   │   │   ├── local-slots.tsx
│   │   │   │   │   │   ├── plugin-tools-panel.tsx
│   │   │   │   │   │   ├── tool-row.tsx
│   │   │   │   │   │   ├── tools-filter-bar.tsx
│   │   │   │   │   │   ├── tools-list.tsx
│   │   │   │   │   │   ├── tools-panel.tsx
│   │   │   │   │   │   ├── tools-status.tsx
│   │   │   │   │   │   ├── tools-summary.tsx
│   │   │   │   │   │   ├── types.ts
│   │   │   │   │   │   ├── use-tools-editor.ts
│   │   │   │   │   │   └── ways-section.tsx
│   │   │   │   │   ├── mcp/   # 9 files
│   │   │   │   │   │   ├── install-catalog-entry.ts
│   │   │   │   │   │   ├── mcp-doc.ts
│   │   │   │   │   │   ├── mcp-editor.tsx
│   │   │   │   │   │   ├── mcp-logs.test.ts
│   │   │   │   │   │   ├── mcp-logs.tsx
│   │   │   │   │   │   ├── mcp-status.ts
│   │   │   │   │   │   ├── use-mcp-draft.ts
│   │   │   │   │   │   ├── use-mcp-probes.ts
│   │   │   │   │   │   └── use-mcp-servers.ts
│   │   │   │   │   ├── plugins/   # 7 files
│   │   │   │   │   │   ├── plugin-packages.test.ts
│   │   │   │   │   │   ├── plugin-packages.ts
│   │   │   │   │   │   ├── plugin-settings-form.test.tsx
│   │   │   │   │   │   ├── plugin-settings-form.tsx
│   │   │   │   │   │   ├── plugins-page-header.test.tsx
│   │   │   │   │   │   ├── plugins-tab.test.tsx
│   │   │   │   │   │   └── plugins-tab.tsx
│   │   │   │   │   ├── skills/   # 9 files
│   │   │   │   │   │   ├── embedded-hub-picker.tsx
│   │   │   │   │   │   ├── frontmatter.test.ts
│   │   │   │   │   │   ├── frontmatter.ts
│   │   │   │   │   │   ├── official-skill-detail.tsx
│   │   │   │   │   │   ├── skill-detail.tsx
│   │   │   │   │   │   ├── skill-provenance.test.ts
│   │   │   │   │   │   ├── skill-provenance.ts
│   │   │   │   │   │   ├── skills-data.ts
│   │   │   │   │   │   └── skills-tab.tsx
│   │   │   │   │   ├── toolsets/   # 4 files
│   │   │   │   │   │   ├── tool-calls.ts
│   │   │   │   │   │   ├── toolset-detail.tsx
│   │   │   │   │   │   ├── toolsets-data.ts
│   │   │   │   │   │   └── toolsets-tab.tsx
│   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── primitives.tsx
│   │   │   │   │   └── scope-selector.tsx
│   │   │   │   ├── chat/   # 370 files, 4 dirs
│   │   │   │   │   ├── composer/   # 166 files, 2 dirs
│   │   │   │   │   │   ├── hooks/   # 59 files
│   │   │   │   │   │   │   ├── slash-localization.test.tsx
│   │   │   │   │   │   │   ├── use-at-completions-contrib.test.tsx
│   │   │   │   │   │   │   ├── use-at-completions.test.ts
│   │   │   │   │   │   │   ├── use-at-completions.ts
│   │   │   │   │   │   │   ├── use-auto-speak-replies.owner.test.tsx
│   │   │   │   │   │   │   ├── use-auto-speak-replies.test.tsx
│   │   │   │   │   │   │   ├── use-auto-speak-replies.ts
│   │   │   │   │   │   │   ├── use-composer-branch.ts
│   │   │   │   │   │   │   ├── use-composer-draft.test.tsx
│   │   │   │   │   │   │   ├── use-composer-draft.ts
│   │   │   │   │   │   │   ├── use-composer-drop.ts
│   │   │   │   │   │   │   ├── use-composer-esc-cancel.test.tsx
│   │   │   │   │   │   │   ├── use-composer-esc-cancel.ts
│   │   │   │   │   │   │   ├── use-composer-metrics.test.tsx
│   │   │   │   │   │   │   ├── use-composer-metrics.ts
│   │   │   │   │   │   │   ├── use-composer-placeholder.ts
│   │   │   │   │   │   │   ├── use-composer-popout.test.tsx
│   │   │   │   │   │   │   ├── use-composer-popout.ts
│   │   │   │   │   │   │   ├── use-composer-queue.test.tsx
│   │   │   │   │   │   │   ├── use-composer-queue.ts
│   │   │   │   │   │   │   ├── use-composer-screenshot.test.tsx
│   │   │   │   │   │   │   ├── use-composer-screenshot.ts
│   │   │   │   │   │   │   ├── use-composer-submit.restore-scoping.test.tsx
│   │   │   │   │   │   │   ├── use-composer-submit.test.tsx
│   │   │   │   │   │   │   ├── use-composer-submit.ts
│   │   │   │   │   │   │   ├── use-composer-trigger.test.ts
│   │   │   │   │   │   │   ├── use-composer-trigger.ts
│   │   │   │   │   │   │   ├── use-composer-undo.test.tsx
│   │   │   │   │   │   │   ├── use-composer-undo.ts
│   │   │   │   │   │   │   ├── use-composer-url-dialog.test.tsx
│   │   │   │   │   │   │   ├── use-composer-url-dialog.ts
│   │   │   │   │   │   │   ├── use-composer-voice-shortcuts.test.tsx
│   │   │   │   │   │   │   ├── use-composer-voice.test.tsx
│   │   │   │   │   │   │   ├── use-composer-voice.ts
│   │   │   │   │   │   │   ├── use-emoji-completions.ts
│   │   │   │   │   │   │   ├── use-live-completion-adapter.ts
│   │   │   │   │   │   │   ├── use-mic-recorder.test.tsx
│   │   │   │   │   │   │   ├── use-mic-recorder.ts
│   │   │   │   │   │   │   ├── use-micro-actions.ts
│   │   │   │   │   │   │   ├── use-popout-drag.test.tsx
│   │   │   │   │   │   │   ├── use-popout-drag.ts
│   │   │   │   │   │   │   ├── use-slash-completions.test.tsx
│   │   │   │   │   │   │   ├── use-slash-completions.ts
│   │   │   │   │   │   │   ├── use-status-drawer.test.tsx
│   │   │   │   │   │   │   ├── use-status-drawer.ts
│   │   │   │   │   │   │   ├── use-status-presence.test.ts
│   │   │   │   │   │   │   ├── use-status-presence.ts
│   │   │   │   │   │   │   ├── use-voice-conversation-boundary.test.tsx
│   │   │   │   │   │   │   ├── use-voice-conversation-meter.test.tsx
│   │   │   │   │   │   │   ├── use-voice-conversation-rearm.test.tsx
│   │   │   │   │   │   │   ├── use-voice-conversation-stale-reply.test.tsx
│   │   │   │   │   │   │   ├── use-voice-conversation-warmup.test.tsx
│   │   │   │   │   │   │   ├── use-voice-conversation.test.tsx
│   │   │   │   │   │   │   ├── use-voice-conversation.ts
│   │   │   │   │   │   │   ├── use-voice-live-conversation.owner.test.tsx
│   │   │   │   │   │   │   ├── use-voice-live-conversation.test.ts
│   │   │   │   │   │   │   ├── use-voice-live-conversation.ts
│   │   │   │   │   │   │   ├── use-voice-recorder-warmup.test.tsx
│   │   │   │   │   │   │   └── use-voice-recorder.ts
│   │   │   │   │   │   ├── status-stack/   # 28 files
│   │   │   │   │   │   │   ├── coding-row.test.tsx
│   │   │   │   │   │   │   ├── coding-row.tsx
│   │   │   │   │   │   │   ├── collapsed-indicator.test.tsx
│   │   │   │   │   │   │   ├── default-collapse.test.tsx
│   │   │   │   │   │   │   ├── drawer.css
│   │   │   │   │   │   │   ├── drawer.tsx
│   │   │   │   │   │   │   ├── goal-indicator.test.tsx
│   │   │   │   │   │   │   ├── hidden-pane-subagent-polls.test.tsx
│   │   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   │   ├── polling-guard.test.tsx
│   │   │   │   │   │   │   ├── preview-order.test.tsx
│   │   │   │   │   │   │   ├── preview-row.test.tsx
│   │   │   │   │   │   │   ├── preview-row.tsx
│   │   │   │   │   │   │   ├── session-control-goal.tsx
│   │   │   │   │   │   │   ├── session-control-heartbeat.tsx
│   │   │   │   │   │   │   ├── session-control-loop.tsx
│   │   │   │   │   │   │   ├── session-control-utils.ts
│   │   │   │   │   │   │   ├── session-control.test.tsx
│   │   │   │   │   │   │   ├── session-control.tsx
│   │   │   │   │   │   │   ├── status-row.tsx
│   │   │   │   │   │   │   ├── subagent-controls.test.tsx
│   │   │   │   │   │   │   ├── subagent-controls.tsx
│   │   │   │   │   │   │   ├── subagent-hydration.test.tsx
│   │   │   │   │   │   │   ├── subagent-lifecycle.test.tsx
│   │   │   │   │   │   │   ├── subagent-section.test.tsx
│   │   │   │   │   │   │   ├── subagent-section.tsx
│   │   │   │   │   │   │   ├── subagent-transcript.tsx
│   │   │   │   │   │   │   └── use-subagent-snapshot.ts
│   │   │   │   │   │   ├── at-folder-navigation.test.tsx
│   │   │   │   │   │   ├── attachments.test.tsx
│   │   │   │   │   │   ├── attachments.tsx
│   │   │   │   │   │   ├── completion-drawer.tsx
│   │   │   │   │   │   ├── composer-text-guard.test.tsx
│   │   │   │   │   │   ├── composer-utils-width.test.ts
│   │   │   │   │   │   ├── composer-utils.test.ts
│   │   │   │   │   │   ├── composer-utils.ts
│   │   │   │   │   │   ├── context-menu.tsx
│   │   │   │   │   │   ├── contrib.test.ts
│   │   │   │   │   │   ├── contrib.ts
│   │   │   │   │   │   ├── control-classes.ts
│   │   │   │   │   │   ├── controls.test.tsx
│   │   │   │   │   │   ├── controls.tsx
│   │   │   │   │   │   ├── directive-actions.test.tsx
│   │   │   │   │   │   ├── directive-actions.tsx
│   │   │   │   │   │   ├── directive-label.test.ts
│   │   │   │   │   │   ├── directive-scope.test.ts
│   │   │   │   │   │   ├── drop-affordance.ts
│   │   │   │   │   │   ├── empty-composer.test.ts
│   │   │   │   │   │   ├── enter-stale-ime-flag.test.tsx
│   │   │   │   │   │   ├── enter-submit-dom-race.test.tsx
│   │   │   │   │   │   ├── floating-state.ts
│   │   │   │   │   │   ├── floating-surface.test.tsx
│   │   │   │   │   │   ├── floating-surface.tsx
│   │   │   │   │   │   ├── floating-target-editable-guard.test.ts
│   │   │   │   │   │   ├── floating-target-floating-layer.test.ts
│   │   │   │   │   │   ├── floating-target-selection-guard.test.ts
│   │   │   │   │   │   ├── floating-target.ts
│   │   │   │   │   │   ├── focus-chord.test.ts
│   │   │   │   │   │   ├── focus-chord.ts
│   │   │   │   │   │   ├── focus.test.ts
│   │   │   │   │   │   ├── focus.ts
│   │   │   │   │   │   ├── help-hint.tsx
│   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   ├── inline-references.test.ts
│   │   │   │   │   │   ├── inline-refs.ts
│   │   │   │   │   │   ├── large-paste.test.ts
│   │   │   │   │   │   ├── large-paste.ts
│   │   │   │   │   │   ├── micro-actions.tsx
│   │   │   │   │   │   ├── model-pill.test.tsx
│   │   │   │   │   │   ├── model-pill.tsx
│   │   │   │   │   │   ├── paste-to-focus.test.ts
│   │   │   │   │   │   ├── paste-to-focus.ts
│   │   │   │   │   │   ├── paste-url-is-text.test.tsx
│   │   │   │   │   │   ├── path-refs.test.ts
│   │   │   │   │   │   ├── path-refs.ts
│   │   │   │   │   │   ├── queue-panel.test.tsx
│   │   │   │   │   │   ├── queue-panel.tsx
│   │   │   │   │   │   ├── reasoning-pill.test.tsx
│   │   │   │   │   │   ├── reasoning-pill.tsx
│   │   │   │   │   │   ├── restored-draft-notice.tsx
│   │   │   │   │   │   ├── rich-editor.test.ts
│   │   │   │   │   │   ├── rich-editor.ts
│   │   │   │   │   │   ├── scope.tsx
│   │   │   │   │   │   ├── slash-refs.test.ts
│   │   │   │   │   │   ├── slash-refs.ts
│   │   │   │   │   │   ├── start-voice-button.tsx
│   │   │   │   │   │   ├── suggestion-pills.test.tsx
│   │   │   │   │   │   ├── suggestion-pills.tsx
│   │   │   │   │   │   ├── test-utils.ts
│   │   │   │   │   │   ├── text-utils.test.ts
│   │   │   │   │   │   ├── text-utils.ts
│   │   │   │   │   │   ├── trigger-popover-description.test.tsx
│   │   │   │   │   │   ├── trigger-popover.test.tsx
│   │   │   │   │   │   ├── trigger-popover.tsx
│   │   │   │   │   │   ├── types.ts
│   │   │   │   │   │   ├── undo-cut-drag.test.tsx
│   │   │   │   │   │   ├── undo-history.test.ts
│   │   │   │   │   │   ├── undo-history.ts
│   │   │   │   │   │   ├── url-dialog.tsx
│   │   │   │   │   │   ├── url-refs.test.ts
│   │   │   │   │   │   ├── url-refs.ts
│   │   │   │   │   │   ├── visibility.ts
│   │   │   │   │   │   ├── voice-activity.test.tsx
│   │   │   │   │   │   ├── voice-activity.tsx
│   │   │   │   │   │   ├── voice-engine-rows.tsx
│   │   │   │   │   │   ├── voice-fan.tsx
│   │   │   │   │   │   └── voice-menu.tsx
│   │   │   │   │   ├── hooks/   # 3 files
│   │   │   │   │   │   ├── use-composer-actions.test.ts
│   │   │   │   │   │   ├── use-composer-actions.ts
│   │   │   │   │   │   └── use-file-drop-zone.ts
│   │   │   │   │   ├── right-rail/   # 39 files
│   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   ├── preview-act.test.ts
│   │   │   │   │   │   ├── preview-act.ts
│   │   │   │   │   │   ├── preview-active-tab.ts
│   │   │   │   │   │   ├── preview-annotate-card.test.tsx
│   │   │   │   │   │   ├── preview-annotate-card.tsx
│   │   │   │   │   │   ├── preview-annotate-host.test.ts
│   │   │   │   │   │   ├── preview-annotate-host.ts
│   │   │   │   │   │   ├── preview-artifact.test.tsx
│   │   │   │   │   │   ├── preview-artifact.tsx
│   │   │   │   │   │   ├── preview-browser-bar.test.tsx
│   │   │   │   │   │   ├── preview-browser-bar.tsx
│   │   │   │   │   │   ├── preview-console-state.test.ts
│   │   │   │   │   │   ├── preview-console-state.ts
│   │   │   │   │   │   ├── preview-console-store.ts
│   │   │   │   │   │   ├── preview-console.tsx
│   │   │   │   │   │   ├── preview-drive.ts
│   │   │   │   │   │   ├── preview-file-save-scope.test.tsx
│   │   │   │   │   │   ├── preview-file.test.tsx
│   │   │   │   │   │   ├── preview-file.tsx
│   │   │   │   │   │   ├── preview-guest-offscreen.ts
│   │   │   │   │   │   ├── preview-input.test.ts
│   │   │   │   │   │   ├── preview-input.ts
│   │   │   │   │   │   ├── preview-mind.ts
│   │   │   │   │   │   ├── preview-nav.test.ts
│   │   │   │   │   │   ├── preview-nav.ts
│   │   │   │   │   │   ├── preview-nudge.ts
│   │   │   │   │   │   ├── preview-pane.test.tsx
│   │   │   │   │   │   ├── preview-pane.tsx
│   │   │   │   │   │   ├── preview-popout-bridge.test.ts
│   │   │   │   │   │   ├── preview-popout-bridge.ts
│   │   │   │   │   │   ├── preview-reader.test.ts
│   │   │   │   │   │   ├── preview-reader.ts
│   │   │   │   │   │   ├── preview-script-runner.ts
│   │   │   │   │   │   ├── preview-tour.ts
│   │   │   │   │   │   ├── preview-typing-abort.ts
│   │   │   │   │   │   ├── preview.tsx
│   │   │   │   │   │   ├── real-profile-consent-dialog.test.tsx
│   │   │   │   │   │   └── real-profile-consent-dialog.tsx
│   │   │   │   │   ├── sidebar/   # 93 files, 1 dirs
│   │   │   │   │   │   ├── projects/   # 17 files
│   │   │   │   │   │   │   ├── base-branch-picker.test.tsx
│   │   │   │   │   │   │   ├── base-branch-picker.tsx
│   │   │   │   │   │   │   ├── entered-content.tsx
│   │   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   │   ├── model.test.ts
│   │   │   │   │   │   │   ├── model.ts
│   │   │   │   │   │   │   ├── overview-row.test.tsx
│   │   │   │   │   │   │   ├── overview-row.tsx
│   │   │   │   │   │   │   ├── project-appearance.tsx
│   │   │   │   │   │   │   ├── project-menu.test.tsx
│   │   │   │   │   │   │   ├── project-menu.tsx
│   │   │   │   │   │   │   ├── workspace-group.tsx
│   │   │   │   │   │   │   ├── workspace-groups.test.ts
│   │   │   │   │   │   │   ├── workspace-groups.ts
│   │   │   │   │   │   │   ├── workspace-header.test.tsx
│   │   │   │   │   │   │   ├── workspace-header.tsx
│   │   │   │   │   │   │   └── worktree-dialog.tsx
│   │   │   │   │   │   ├── archive-copy.test.ts
│   │   │   │   │   │   ├── chat-sidebar.integration.test.tsx
│   │   │   │   │   │   ├── chrome-section-add-button.test.tsx
│   │   │   │   │   │   ├── chrome.tsx
│   │   │   │   │   │   ├── connection-glyph.tsx
│   │   │   │   │   │   ├── connection-switcher.test.tsx
│   │   │   │   │   │   ├── connection-switcher.tsx
│   │   │   │   │   │   ├── cron-jobs-section.test.tsx
│   │   │   │   │   │   ├── cron-jobs-section.tsx
│   │   │   │   │   │   ├── filter-menu.test.tsx
│   │   │   │   │   │   ├── filter-menu.tsx
│   │   │   │   │   │   ├── fleet-gateway-menu-group.tsx
│   │   │   │   │   │   ├── fleet-rail.test.ts
│   │   │   │   │   │   ├── fleet-rail.ts
│   │   │   │   │   │   ├── gateway-group-model.test.ts
│   │   │   │   │   │   ├── gateway-group-model.ts
│   │   │   │   │   │   ├── gateway-group-preferences.test.ts
│   │   │   │   │   │   ├── gateway-group-preferences.ts
│   │   │   │   │   │   ├── gateway-groups-drag.test.tsx
│   │   │   │   │   │   ├── gateway-groups.test.tsx
│   │   │   │   │   │   ├── gateway-groups.tsx
│   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   ├── load-more-row.test.tsx
│   │   │   │   │   │   ├── load-more-row.tsx
│   │   │   │   │   │   ├── local-device-switch.tsx
│   │   │   │   │   │   ├── order.test.ts
│   │   │   │   │   │   ├── order.ts
│   │   │   │   │   │   ├── profile-dropdown-switcher.test.tsx
│   │   │   │   │   │   ├── profile-dropdown-switcher.tsx
│   │   │   │   │   │   ├── profile-launch-menu.test.tsx
│   │   │   │   │   │   ├── profile-launch-menu.tsx
│   │   │   │   │   │   ├── profile-rail-connect.test.tsx
│   │   │   │   │   │   ├── profile-rail-fleet.test.tsx
│   │   │   │   │   │   ├── profile-rail-status.test.tsx
│   │   │   │   │   │   ├── profile-remote-override-dialog.test.tsx
│   │   │   │   │   │   ├── profile-remote-override-dialog.tsx
│   │   │   │   │   │   ├── profile-scope.test.ts
│   │   │   │   │   │   ├── profile-scope.ts
│   │   │   │   │   │   ├── profile-switcher.tsx
│   │   │   │   │   │   ├── project-dialog.test.tsx
│   │   │   │   │   │   ├── project-dialog.tsx
│   │   │   │   │   │   ├── project-filter.test.ts
│   │   │   │   │   │   ├── project-filter.ts
│   │   │   │   │   │   ├── reorderable-list.tsx
│   │   │   │   │   │   ├── row-geometry.ts
│   │   │   │   │   │   ├── search-result-to-session.test.ts
│   │   │   │   │   │   ├── search-results-order.test.ts
│   │   │   │   │   │   ├── section-states.tsx
│   │   │   │   │   │   ├── session-actions-menu.test.ts
│   │   │   │   │   │   ├── session-actions-menu.test.tsx
│   │   │   │   │   │   ├── session-actions-menu.tsx
│   │   │   │   │   │   ├── session-index.test.ts
│   │   │   │   │   │   ├── session-index.ts
│   │   │   │   │   │   ├── session-row-actions.test.tsx
│   │   │   │   │   │   ├── session-row-details.test.ts
│   │   │   │   │   │   ├── session-row-details.ts
│   │   │   │   │   │   ├── session-row-gesture.test.ts
│   │   │   │   │   │   ├── session-row-gesture.ts
│   │   │   │   │   │   ├── session-row-rename-drag.test.tsx
│   │   │   │   │   │   ├── session-row-slots.tsx
│   │   │   │   │   │   ├── session-row.test.tsx
│   │   │   │   │   │   ├── session-row.tsx
│   │   │   │   │   │   ├── sessions-section-new-session-drag.test.tsx
│   │   │   │   │   │   ├── sessions-section.tsx
│   │   │   │   │   │   ├── split-submenu.tsx
│   │   │   │   │   │   ├── storage-corrupt-notice.test.tsx
│   │   │   │   │   │   ├── strip-fts-markers.test.ts
│   │   │   │   │   │   ├── use-entered-project-sessions.test.ts
│   │   │   │   │   │   ├── use-entered-project-sessions.ts
│   │   │   │   │   │   ├── use-fleet-roster.ts
│   │   │   │   │   │   ├── use-profile-prewarm.test.ts
│   │   │   │   │   │   ├── use-profile-prewarm.ts
│   │   │   │   │   │   ├── use-profile-rail-refresh-on-active.test.ts
│   │   │   │   │   │   ├── use-profile-rail-refresh-on-active.ts
│   │   │   │   │   │   ├── virtual-session-list.test.tsx
│   │   │   │   │   │   └── virtual-session-list.tsx
│   │   │   │   │   ├── browser-popout-handoff.test.tsx
│   │   │   │   │   ├── browser-popout-shell.tsx
│   │   │   │   │   ├── chat-drop-overlay.tsx
│   │   │   │   │   ├── chat-swap-overlay.test.tsx
│   │   │   │   │   ├── chat-swap-overlay.tsx
│   │   │   │   │   ├── close-tab.test.ts
│   │   │   │   │   ├── close-tab.ts
│   │   │   │   │   ├── history-window.test.tsx
│   │   │   │   │   ├── history-window.ts
│   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── intro-visibility.test.ts
│   │   │   │   │   ├── intro-visibility.ts
│   │   │   │   │   ├── new-session-drag.test.ts
│   │   │   │   │   ├── new-session-drag.ts
│   │   │   │   │   ├── pane-mirror.ts
│   │   │   │   │   ├── perf-probe.tsx
│   │   │   │   │   ├── pr-tag.tsx
│   │   │   │   │   ├── preview-error-close.test.tsx
│   │   │   │   │   ├── preview-tab-pin-menu.test.tsx
│   │   │   │   │   ├── preview-tile-live-body.test.tsx
│   │   │   │   │   ├── preview-tile.test.ts
│   │   │   │   │   ├── preview-tile.tsx
│   │   │   │   │   ├── profile-tag.tsx
│   │   │   │   │   ├── resume-exhausted-overlay.test.tsx
│   │   │   │   │   ├── resume-exhausted-overlay.tsx
│   │   │   │   │   ├── route-session-state.test.ts
│   │   │   │   │   ├── route-session-state.ts
│   │   │   │   │   ├── route-tile-reactivity.test.tsx
│   │   │   │   │   ├── route-tile-title.test.tsx
│   │   │   │   │   ├── route-tile.tsx
│   │   │   │   │   ├── runtime-backfill.test.tsx
│   │   │   │   │   ├── runtime-repository.test.ts
│   │   │   │   │   ├── runtime-repository.ts
│   │   │   │   │   ├── scroll-to-bottom-button.test.tsx
│   │   │   │   │   ├── scroll-to-bottom-button.tsx
│   │   │   │   │   ├── session-draft-title.tsx
│   │   │   │   │   ├── session-drag.test.ts
│   │   │   │   │   ├── session-drag.ts
│   │   │   │   │   ├── session-status-dot.tsx
│   │   │   │   │   ├── session-tile-actions.test.ts
│   │   │   │   │   ├── session-tile-actions.ts
│   │   │   │   │   ├── session-tile-attachments.test.tsx
│   │   │   │   │   ├── session-tile-owner.test.ts
│   │   │   │   │   ├── session-tile-owner.ts
│   │   │   │   │   ├── session-tile-row.test.ts
│   │   │   │   │   ├── session-tile-slice-title.test.ts
│   │   │   │   │   ├── session-tile.test.ts
│   │   │   │   │   ├── session-tile.tsx
│   │   │   │   │   ├── session-view.test.ts
│   │   │   │   │   ├── session-view.tsx
│   │   │   │   │   ├── short-session-hang-repro.tsx
│   │   │   │   │   ├── surface-vars.test.ts
│   │   │   │   │   ├── surface-vars.ts
│   │   │   │   │   ├── thread-loading.test.ts
│   │   │   │   │   ├── thread-loading.ts
│   │   │   │   │   ├── tile-zone-host.ts
│   │   │   │   │   ├── tour-marker.ts
│   │   │   │   │   ├── transcript-backfill.stale-guard-loop.test.ts
│   │   │   │   │   ├── transcript-backfill.test.ts
│   │   │   │   │   ├── transcript-backfill.ts
│   │   │   │   │   ├── transcript-fold-identity.test.ts
│   │   │   │   │   ├── transcript-retention.test.ts
│   │   │   │   │   ├── transcript-retention.ts
│   │   │   │   │   ├── transcript-window-retention.test.ts
│   │   │   │   │   ├── transcript-window.test.ts
│   │   │   │   │   ├── transcript-window.ts
│   │   │   │   │   ├── use-transcript-retention.test.tsx
│   │   │   │   │   └── use-transcript-retention.ts
│   │   │   │   ├── command-center/   # 5 files
│   │   │   │   │   ├── delete-confirm.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── maintenance.test.tsx
│   │   │   │   │   ├── maintenance.tsx
│   │   │   │   │   └── open-session.test.tsx
│   │   │   │   ├── command-palette/   # 7 files
│   │   │   │   │   ├── contrib.ts
│   │   │   │   │   ├── highlight-watcher.test.tsx
│   │   │   │   │   ├── highlight-watcher.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── marketplace-theme-page.tsx
│   │   │   │   │   ├── pet-palette-page.tsx
│   │   │   │   │   └── status-row.tsx
│   │   │   │   ├── context-menu/   # 6 files
│   │   │   │   │   ├── app-context-menu.test.tsx
│   │   │   │   │   ├── app-context-menu.tsx
│   │   │   │   │   ├── pane-context-menu.test.tsx
│   │   │   │   │   ├── shell-menu-items.tsx
│   │   │   │   │   ├── store.ts
│   │   │   │   │   └── target.ts
│   │   │   │   ├── contrib/   # 50 files, 2 dirs
│   │   │   │   │   ├── dev/   # 1 files
│   │   │   │   │   │   └── credits-notice-demo.ts
│   │   │   │   │   ├── hooks/   # 21 files
│   │   │   │   │   │   ├── completed-reply-refresh.test.tsx
│   │   │   │   │   │   ├── desktop-onboarding-metrics.ts
│   │   │   │   │   │   ├── folded-tool-turn-refresh.test.tsx
│   │   │   │   │   │   ├── live-status-reap.test.ts
│   │   │   │   │   │   ├── live-status-spinner.test.ts
│   │   │   │   │   │   ├── notification-focus.test.tsx
│   │   │   │   │   │   ├── remembered-session.test.ts
│   │   │   │   │   │   ├── remembered-session.ts
│   │   │   │   │   │   ├── restore-late-plugin-route.test.tsx
│   │   │   │   │   │   ├── use-background-sync.test.ts
│   │   │   │   │   │   ├── use-background-sync.test.tsx
│   │   │   │   │   │   ├── use-background-sync.ts
│   │   │   │   │   │   ├── use-desktop-integrations.test.tsx
│   │   │   │   │   │   ├── use-desktop-integrations.ts
│   │   │   │   │   │   ├── use-desktop-metrics.ts
│   │   │   │   │   │   ├── use-pet-bridge.test.ts
│   │   │   │   │   │   ├── use-pet-bridge.ts
│   │   │   │   │   │   ├── use-quick-entry-bridge.test.ts
│   │   │   │   │   │   ├── use-quick-entry-bridge.ts
│   │   │   │   │   │   ├── use-session-tile-delegate.test.ts
│   │   │   │   │   │   └── use-session-tile-delegate.ts
│   │   │   │   │   ├── context.tsx
│   │   │   │   │   ├── controller.tsx
│   │   │   │   │   ├── handoff-leg.ts
│   │   │   │   │   ├── handoff-receipt.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── latest-actions.test.ts
│   │   │   │   │   ├── latest-actions.ts
│   │   │   │   │   ├── layout-presets.ts
│   │   │   │   │   ├── layout-sides.ts
│   │   │   │   │   ├── mcp-install-deeplink-dialog.tsx
│   │   │   │   │   ├── onboarding-handoff.ts
│   │   │   │   │   ├── onboarding-kickoff.ts
│   │   │   │   │   ├── panes.logs.test.tsx
│   │   │   │   │   ├── panes.test.tsx
│   │   │   │   │   ├── panes.tsx
│   │   │   │   │   ├── session-rpc-dispatcher.test.ts
│   │   │   │   │   ├── session-rpc-dispatcher.ts
│   │   │   │   │   ├── sessions-pane-tab-title.test.tsx
│   │   │   │   │   ├── surfaces.app-routes.test.tsx
│   │   │   │   │   ├── surfaces.late-routes.test.tsx
│   │   │   │   │   ├── surfaces.test.tsx
│   │   │   │   │   ├── surfaces.tsx
│   │   │   │   │   ├── types.ts
│   │   │   │   │   ├── wiring-routing.test.ts
│   │   │   │   │   ├── wiring-routing.ts
│   │   │   │   │   ├── wiring.tsx
│   │   │   │   │   ├── workspace-page-header.test.tsx
│   │   │   │   │   └── workspace-page-header.tsx
│   │   │   │   ├── cron/   # 11 files
│   │   │   │   │   ├── blueprints.test.ts
│   │   │   │   │   ├── blueprints.tsx
│   │   │   │   │   ├── cron-actions.test.ts
│   │   │   │   │   ├── cron-actions.ts
│   │   │   │   │   ├── cron-job-model.test.ts
│   │   │   │   │   ├── cron-job-model.ts
│   │   │   │   │   ├── deliver-checkboxes.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── job-state.ts
│   │   │   │   │   ├── open-cron-run.test.ts
│   │   │   │   │   └── open-cron-run.ts
│   │   │   │   ├── gateway/   # 14 files, 1 dirs
│   │   │   │   │   ├── hooks/   # 10 files
│   │   │   │   │   │   ├── gateway-hmr-survivor.test.ts
│   │   │   │   │   │   ├── gateway-hmr-survivor.ts
│   │   │   │   │   │   ├── use-connections-registry.test.tsx
│   │   │   │   │   │   ├── use-connections-registry.ts
│   │   │   │   │   │   ├── use-default-profile-preference.ts
│   │   │   │   │   │   ├── use-gateway-boot-initial-connect.test.ts
│   │   │   │   │   │   ├── use-gateway-boot.test.tsx
│   │   │   │   │   │   ├── use-gateway-boot.ts
│   │   │   │   │   │   ├── use-gateway-request.test.ts
│   │   │   │   │   │   └── use-gateway-request.ts
│   │   │   │   │   ├── gateway-event-dedupe.test.ts
│   │   │   │   │   ├── gateway-event-dedupe.ts
│   │   │   │   │   ├── report-startup-latency.test.ts
│   │   │   │   │   └── report-startup-latency.ts
│   │   │   │   ├── hooks/   # 14 files
│   │   │   │   │   ├── use-config-record.test.tsx
│   │   │   │   │   ├── use-config-record.ts
│   │   │   │   │   ├── use-debounced.ts
│   │   │   │   │   ├── use-keybinds-close-tab.test.tsx
│   │   │   │   │   ├── use-keybinds-right-side.test.ts
│   │   │   │   │   ├── use-keybinds-tab-slot.test.ts
│   │   │   │   │   ├── use-keybinds.ts
│   │   │   │   │   ├── use-on-profile-switch.test.tsx
│   │   │   │   │   ├── use-on-profile-switch.ts
│   │   │   │   │   ├── use-profile-switch-latch.test.ts
│   │   │   │   │   ├── use-profile-switch-latch.ts
│   │   │   │   │   ├── use-refresh-hotkey.ts
│   │   │   │   │   ├── use-route-enum-param.ts
│   │   │   │   │   └── use-route-overlay-active.ts
│   │   │   │   ├── hud/   # 19 files
│   │   │   │   │   ├── click-through.test.ts
│   │   │   │   │   ├── click-through.ts
│   │   │   │   │   ├── composer-drag.test.ts
│   │   │   │   │   ├── composer-drag.ts
│   │   │   │   │   ├── game-overlay.ts
│   │   │   │   │   ├── glass.test.tsx
│   │   │   │   │   ├── glass.ts
│   │   │   │   │   ├── handoff.test.tsx
│   │   │   │   │   ├── handoff.ts
│   │   │   │   │   ├── hud-shell.tsx
│   │   │   │   │   ├── hud-shell.viewed-interval.test.tsx
│   │   │   │   │   ├── layout.test.ts
│   │   │   │   │   ├── layout.ts
│   │   │   │   │   ├── resize-frame.test.tsx
│   │   │   │   │   ├── resize-handle.test.ts
│   │   │   │   │   ├── resize-handle.ts
│   │   │   │   │   ├── thread-focus.ts
│   │   │   │   │   ├── transcript-band.test.tsx
│   │   │   │   │   └── transcript-band.ts
│   │   │   │   ├── learning/   # 1 files
│   │   │   │   │   └── archive-skill-confirm-dialog.tsx
│   │   │   │   ├── messaging/   # 4 files
│   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── platform-icon.tsx
│   │   │   │   │   └── telegram-qr-setup.tsx
│   │   │   │   ├── overlays/   # 7 files
│   │   │   │   │   ├── overlay-breadcrumb-header.tsx
│   │   │   │   │   ├── overlay-chrome.tsx
│   │   │   │   │   ├── overlay-split-layout.test.tsx
│   │   │   │   │   ├── overlay-split-layout.tsx
│   │   │   │   │   ├── overlay-view.tsx
│   │   │   │   │   ├── panel.test.tsx
│   │   │   │   │   └── panel.tsx
│   │   │   │   ├── pet-generate/   # 11 files, 2 dirs
│   │   │   │   │   ├── components/   # 7 files
│   │   │   │   │   │   ├── draft-grid.tsx
│   │   │   │   │   │   ├── empty-hint.tsx
│   │   │   │   │   │   ├── generate-unavailable.tsx
│   │   │   │   │   │   ├── hatch-preview.tsx
│   │   │   │   │   │   ├── hatching-view.tsx
│   │   │   │   │   │   ├── provider-picker.tsx
│   │   │   │   │   │   └── reference-chip.tsx
│   │   │   │   │   ├── lib/   # 2 files
│   │   │   │   │   │   ├── frame-count.ts
│   │   │   │   │   │   └── read-reference-image.ts
│   │   │   │   │   ├── pet-generate-content.tsx
│   │   │   │   │   └── pet-generate-overlay.tsx
│   │   │   │   ├── pet-overlay/   # 2 files
│   │   │   │   │   ├── overlay-root.tsx
│   │   │   │   │   └── pet-overlay-app.tsx
│   │   │   │   ├── profiles/   # 6 files
│   │   │   │   │   ├── create-profile-dialog.tsx
│   │   │   │   │   ├── delete-profile-dialog.tsx
│   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── rename-profile-dialog.test.tsx
│   │   │   │   │   └── rename-profile-dialog.tsx
│   │   │   │   ├── quick-entry/   # 3 files
│   │   │   │   │   ├── quick-entry-app.test.tsx
│   │   │   │   │   ├── quick-entry-app.tsx
│   │   │   │   │   └── quick-entry-root.tsx
│   │   │   │   ├── right-sidebar/   # 58 files, 3 dirs
│   │   │   │   │   ├── files/   # 12 files
│   │   │   │   │   │   ├── dnd-manager.ts
│   │   │   │   │   │   ├── ipc.test.ts
│   │   │   │   │   │   ├── ipc.ts
│   │   │   │   │   │   ├── prefs.test.ts
│   │   │   │   │   │   ├── prefs.ts
│   │   │   │   │   │   ├── remote-picker.test.tsx
│   │   │   │   │   │   ├── remote-picker.tsx
│   │   │   │   │   │   ├── tree-sizing.test.ts
│   │   │   │   │   │   ├── tree.test.tsx
│   │   │   │   │   │   ├── tree.tsx
│   │   │   │   │   │   ├── use-project-tree.test.ts
│   │   │   │   │   │   └── use-project-tree.ts
│   │   │   │   │   ├── review/   # 9 files
│   │   │   │   │   │   ├── churn-bar.tsx
│   │   │   │   │   │   ├── file-tree.test.tsx
│   │   │   │   │   │   ├── file-tree.tsx
│   │   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   ├── ship-bar.test.tsx
│   │   │   │   │   │   ├── ship-bar.tsx
│   │   │   │   │   │   ├── tree-data.test.ts
│   │   │   │   │   │   └── tree-data.ts
│   │   │   │   │   ├── terminal/   # 33 files
│   │   │   │   │   │   ├── active-resize.test.ts
│   │   │   │   │   │   ├── active-resize.ts
│   │   │   │   │   │   ├── agent-terminal-stream.bound.test.ts
│   │   │   │   │   │   ├── agent-terminal-stream.ts
│   │   │   │   │   │   ├── buffer.ts
│   │   │   │   │   │   ├── chrome.tsx
│   │   │   │   │   │   ├── clipboard.test.ts
│   │   │   │   │   │   ├── clipboard.ts
│   │   │   │   │   │   ├── instance.test.tsx
│   │   │   │   │   │   ├── instance.tsx
│   │   │   │   │   │   ├── links.test.ts
│   │   │   │   │   │   ├── links.ts
│   │   │   │   │   │   ├── persistent.test.tsx
│   │   │   │   │   │   ├── persistent.tsx
│   │   │   │   │   │   ├── rail.test.tsx
│   │   │   │   │   │   ├── rail.tsx
│   │   │   │   │   │   ├── reveal-focus.test.ts
│   │   │   │   │   │   ├── reveal-focus.ts
│   │   │   │   │   │   ├── revive-buffer.test.ts
│   │   │   │   │   │   ├── selection.test.ts
│   │   │   │   │   │   ├── selection.ts
│   │   │   │   │   │   ├── terminal-context-menu.test.ts
│   │   │   │   │   │   ├── terminal-context-menu.ts
│   │   │   │   │   │   ├── terminal-font.test.ts
│   │   │   │   │   │   ├── terminal-font.ts
│   │   │   │   │   │   ├── terminals.test.ts
│   │   │   │   │   │   ├── terminals.ts
│   │   │   │   │   │   ├── use-agent-terminal.test.tsx
│   │   │   │   │   │   ├── use-agent-terminal.ts
│   │   │   │   │   │   ├── use-terminal-font.test.tsx
│   │   │   │   │   │   ├── use-terminal-font.ts
│   │   │   │   │   │   ├── use-terminal-session.ts
│   │   │   │   │   │   └── workspace.tsx
│   │   │   │   │   ├── file-actions.tsx
│   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── store.ts
│   │   │   │   ├── session/   # 147 files, 1 dirs
│   │   │   │   │   ├── hooks/   # 142 files, 3 dirs
│   │   │   │   │   │   ├── use-message-stream/   # 71 files, 1 dirs
│   │   │   │   │   │   │   ├── gateway-event/   # 25 files
│   │   │   │   │   │   │   │   ├── desktop-bridge.reaction.test.ts
│   │   │   │   │   │   │   │   ├── desktop-bridge.test.ts
│   │   │   │   │   │   │   │   ├── desktop-bridge.ts
│   │   │   │   │   │   │   │   ├── fallback-switch.test.ts
│   │   │   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   │   │   ├── input-requests.approval-timeout.test.ts
│   │   │   │   │   │   │   │   ├── input-requests.test.ts
│   │   │   │   │   │   │   │   ├── input-requests.ts
│   │   │   │   │   │   │   │   ├── lifecycle.approval-cancelled.test.ts
│   │   │   │   │   │   │   │   ├── lifecycle.test.ts
│   │   │   │   │   │   │   │   ├── lifecycle.ts
│   │   │   │   │   │   │   │   ├── message-stream.test.ts
│   │   │   │   │   │   │   │   ├── message-stream.ts
│   │   │   │   │   │   │   │   ├── server-requests.test.ts
│   │   │   │   │   │   │   │   ├── server-requests.ts
│   │   │   │   │   │   │   │   ├── session-control.test.ts
│   │   │   │   │   │   │   │   ├── session-control.ts
│   │   │   │   │   │   │   │   ├── session-info.test.ts
│   │   │   │   │   │   │   │   ├── session-info.ts
│   │   │   │   │   │   │   │   ├── status.test.ts
│   │   │   │   │   │   │   │   ├── status.ts
│   │   │   │   │   │   │   │   ├── tools-preview.test.ts
│   │   │   │   │   │   │   │   ├── tools-subagent-interrupt.test.ts
│   │   │   │   │   │   │   │   ├── tools.ts
│   │   │   │   │   │   │   │   └── types.ts
│   │   │   │   │   │   │   ├── agent-init-error.test.tsx
│   │   │   │   │   │   │   ├── approval-mode-event.test.tsx
│   │   │   │   │   │   │   ├── background-complete-event.test.tsx
│   │   │   │   │   │   │   ├── background-review-interrupt.test.tsx
│   │   │   │   │   │   │   ├── btw-complete-event.test.tsx
│   │   │   │   │   │   │   ├── clarify-hydration.test.tsx
│   │   │   │   │   │   │   ├── collapse-duplicate-final.ts
│   │   │   │   │   │   │   ├── compaction-event.test.tsx
│   │   │   │   │   │   │   ├── completion-boundaries.test.tsx
│   │   │   │   │   │   │   ├── completion-projections.test.tsx
│   │   │   │   │   │   │   ├── composer-model-event.test.tsx
│   │   │   │   │   │   │   ├── delta-flush.test.tsx
│   │   │   │   │   │   │   ├── duplicate-background-reply.test.tsx
│   │   │   │   │   │   │   ├── duplicate-completion.test.tsx
│   │   │   │   │   │   │   ├── duplicate-delivery-120104.test.tsx
│   │   │   │   │   │   │   ├── folded-segment-refresh.test.tsx
│   │   │   │   │   │   │   ├── heartbeat-complete-reorder.test.tsx
│   │   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   │   ├── interim-history.test.tsx
│   │   │   │   │   │   │   ├── interim-redelivery.test.tsx
│   │   │   │   │   │   │   ├── interim-sealing.test.tsx
│   │   │   │   │   │   │   ├── interrupted-reply.test.tsx
│   │   │   │   │   │   │   ├── interrupted-reply.ts
│   │   │   │   │   │   │   ├── interrupted-status-sync.test.tsx
│   │   │   │   │   │   │   ├── late-tool-events.test.tsx
│   │   │   │   │   │   │   ├── moa-progress-event.test.tsx
│   │   │   │   │   │   │   ├── moa-reference-event.test.tsx
│   │   │   │   │   │   │   ├── peer-transcript-notify.test.tsx
│   │   │   │   │   │   │   ├── pet-tool-failure-event.test.tsx
│   │   │   │   │   │   │   ├── provider-wait-event.test.tsx
│   │   │   │   │   │   │   ├── response-occurrences.test.tsx
│   │   │   │   │   │   │   ├── response-parts.ts
│   │   │   │   │   │   │   ├── session-info-side-effects.test.tsx
│   │   │   │   │   │   │   ├── session-reclaimed.test.tsx
│   │   │   │   │   │   │   ├── stale-pending-settle.test.tsx
│   │   │   │   │   │   │   ├── steer-arrival-order.test.tsx
│   │   │   │   │   │   │   ├── stream-flush.test.tsx
│   │   │   │   │   │   │   ├── terminal-error-frame.test.tsx
│   │   │   │   │   │   │   ├── test-harness.tsx
│   │   │   │   │   │   │   ├── timeline-events.test.tsx
│   │   │   │   │   │   │   ├── todo-cleanup.test.tsx
│   │   │   │   │   │   │   ├── tool-drafting-event.test.tsx
│   │   │   │   │   │   │   ├── transformed-final.test.tsx
│   │   │   │   │   │   │   ├── usage.test.tsx
│   │   │   │   │   │   │   ├── utils.test.ts
│   │   │   │   │   │   │   └── utils.ts
│   │   │   │   │   │   ├── use-prompt-actions/   # 17 files
│   │   │   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   │   ├── queue-if-busy.ts
│   │   │   │   │   │   │   ├── resolve-target-session.test.ts
│   │   │   │   │   │   │   ├── resolve-target-session.ts
│   │   │   │   │   │   │   ├── rewind.test.ts
│   │   │   │   │   │   │   ├── rewind.ts
│   │   │   │   │   │   │   ├── single-flight-resume.test.ts
│   │   │   │   │   │   │   ├── single-flight-resume.ts
│   │   │   │   │   │   │   ├── slash.ts
│   │   │   │   │   │   │   ├── steering-recovery.test.tsx
│   │   │   │   │   │   │   ├── steering-session.ts
│   │   │   │   │   │   │   ├── submit-view-binding.test.ts
│   │   │   │   │   │   │   ├── submit.ts
│   │   │   │   │   │   │   ├── upload-composer-attachment.test.ts
│   │   │   │   │   │   │   ├── utils.test.ts
│   │   │   │   │   │   │   └── utils.ts
│   │   │   │   │   │   ├── use-session-actions/   # 24 files
│   │   │   │   │   │   │   ├── create-overrides.ts
│   │   │   │   │   │   │   ├── created-this-run.ts
│   │   │   │   │   │   │   ├── display-hydration.ts
│   │   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   │   ├── live-turn-remainder.test.ts
│   │   │   │   │   │   │   ├── live-turn-remainder.ts
│   │   │   │   │   │   │   ├── pending-turn-identity.ts
│   │   │   │   │   │   │   ├── persisted-live-turn.ts
│   │   │   │   │   │   │   ├── provisional-transcript.ts
│   │   │   │   │   │   │   ├── remove-archived-session.test.tsx
│   │   │   │   │   │   │   ├── resolve-stored-session.test.ts
│   │   │   │   │   │   │   ├── restore-pending-clarify.test.ts
│   │   │   │   │   │   │   ├── restore-pending-clarify.ts
│   │   │   │   │   │   │   ├── restore-pending-connection.ts
│   │   │   │   │   │   │   ├── resume-empty-prose-pairing.test.ts
│   │   │   │   │   │   │   ├── resume-structural-parts.test.ts
│   │   │   │   │   │   │   ├── session-create-request.test.ts
│   │   │   │   │   │   │   ├── session-create-request.ts
│   │   │   │   │   │   │   ├── streamed-reply-survives-sync.test.ts
│   │   │   │   │   │   │   ├── transcript-provenance.test.ts
│   │   │   │   │   │   │   ├── transcript-provenance.ts
│   │   │   │   │   │   │   ├── unarchive-session.test.tsx
│   │   │   │   │   │   │   ├── utils.test.ts
│   │   │   │   │   │   │   └── utils.ts
│   │   │   │   │   │   ├── branch-owner-routing.integration.test.ts
│   │   │   │   │   │   ├── default-new-session.test.tsx
│   │   │   │   │   │   ├── preview-open.test.tsx
│   │   │   │   │   │   ├── profile-rail-fresh-chat-owner.test.tsx
│   │   │   │   │   │   ├── resume-occurrences.test.tsx
│   │   │   │   │   │   ├── session-context-drift.test.ts
│   │   │   │   │   │   ├── session-context-drift.ts
│   │   │   │   │   │   ├── use-background-queue-drain.test.tsx
│   │   │   │   │   │   ├── use-background-queue-drain.ts
│   │   │   │   │   │   ├── use-background-queue-preservation.test.tsx
│   │   │   │   │   │   ├── use-context-suggestions.ts
│   │   │   │   │   │   ├── use-cwd-actions.test.tsx
│   │   │   │   │   │   ├── use-cwd-actions.ts
│   │   │   │   │   │   ├── use-minerva-config.test.ts
│   │   │   │   │   │   ├── use-minerva-config.ts
│   │   │   │   │   │   ├── use-model-controls.test.tsx
│   │   │   │   │   │   ├── use-model-controls.ts
│   │   │   │   │   │   ├── use-preview-routing.ts
│   │   │   │   │   │   ├── use-route-resume.test.tsx
│   │   │   │   │   │   ├── use-route-resume.ts
│   │   │   │   │   │   ├── use-session-actions.test.tsx
│   │   │   │   │   │   ├── use-session-list-actions.reactivation.test.tsx
│   │   │   │   │   │   ├── use-session-list-actions.test.tsx
│   │   │   │   │   │   ├── use-session-list-actions.ts
│   │   │   │   │   │   ├── use-session-state-cache.test.tsx
│   │   │   │   │   │   ├── use-session-state-cache.ts
│   │   │   │   │   │   ├── use-transcript-peer-sync.test.tsx
│   │   │   │   │   │   ├── use-transcript-peer-sync.ts
│   │   │   │   │   │   ├── warm-resume-replay-barrier.test.tsx
│   │   │   │   │   │   └── wrong-session-closeout.test.tsx
│   │   │   │   │   ├── new-session-route.ts
│   │   │   │   │   ├── session-state-cache.test.ts
│   │   │   │   │   ├── session-state-cache.ts
│   │   │   │   │   ├── workspace-session-target.test.ts
│   │   │   │   │   └── workspace-session-target.ts
│   │   │   │   ├── session-import/   # 3 files
│   │   │   │   │   ├── api.ts
│   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   └── index.tsx
│   │   │   │   ├── settings/   # 149 files, 2 dirs
│   │   │   │   │   ├── billing/   # 30 files
│   │   │   │   │   │   ├── abbble-plans-section.test.tsx
│   │   │   │   │   │   ├── abbble-plans-section.tsx
│   │   │   │   │   │   ├── account-row-value.tsx
│   │   │   │   │   │   ├── api.test.ts
│   │   │   │   │   │   ├── api.ts
│   │   │   │   │   │   ├── auto-reload-row.tsx
│   │   │   │   │   │   ├── billing-amounts.ts
│   │   │   │   │   │   ├── current-plan-card.tsx
│   │   │   │   │   │   ├── dev-fixtures.ts
│   │   │   │   │   │   ├── errors.test.ts
│   │   │   │   │   │   ├── errors.ts
│   │   │   │   │   │   ├── fixtures.test-util.ts
│   │   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   ├── inline-feedback.tsx
│   │   │   │   │   │   ├── open-external.ts
│   │   │   │   │   │   ├── plans-view.tsx
│   │   │   │   │   │   ├── simulated-api.test.ts
│   │   │   │   │   │   ├── simulated-api.ts
│   │   │   │   │   │   ├── tier-art.test.ts
│   │   │   │   │   │   ├── tier-art.tsx
│   │   │   │   │   │   ├── types.ts
│   │   │   │   │   │   ├── use-billing-state.test.ts
│   │   │   │   │   │   ├── use-billing-state.ts
│   │   │   │   │   │   ├── use-charge-poller.test.ts
│   │   │   │   │   │   ├── use-charge-poller.ts
│   │   │   │   │   │   ├── use-step-up.test.tsx
│   │   │   │   │   │   ├── use-step-up.ts
│   │   │   │   │   │   ├── use-subscription-change.test.tsx
│   │   │   │   │   │   └── use-subscription-change.ts
│   │   │   │   │   ├── memory/   # 6 files
│   │   │   │   │   │   ├── connect.tsx
│   │   │   │   │   │   ├── field-control.tsx
│   │   │   │   │   │   ├── provider-config-modal.test.tsx
│   │   │   │   │   │   ├── provider-config-modal.tsx
│   │   │   │   │   │   ├── provider-config-panel.test.tsx
│   │   │   │   │   │   └── provider-config-panel.tsx
│   │   │   │   │   ├── about-settings.test.tsx
│   │   │   │   │   ├── about-settings.tsx
│   │   │   │   │   ├── appearance-contrib.test.tsx
│   │   │   │   │   ├── appearance-contrib.tsx
│   │   │   │   │   ├── appearance-settings.extra-slot.test.tsx
│   │   │   │   │   ├── appearance-settings.tsx
│   │   │   │   │   ├── appearance-subpages.ts
│   │   │   │   │   ├── browser-real-profile-panel.test.tsx
│   │   │   │   │   ├── browser-real-profile-panel.tsx
│   │   │   │   │   ├── chat-font-setting.test.tsx
│   │   │   │   │   ├── chat-font-setting.tsx
│   │   │   │   │   ├── cloud-team-change.ts
│   │   │   │   │   ├── combobox-input.tsx
│   │   │   │   │   ├── computer-use-panel.tsx
│   │   │   │   │   ├── config-field-voice-locale.test.tsx
│   │   │   │   │   ├── config-field.tsx
│   │   │   │   │   ├── config-settings.test.tsx
│   │   │   │   │   ├── config-settings.tsx
│   │   │   │   │   ├── config-subpages.ts
│   │   │   │   │   ├── connections-registry.test.tsx
│   │   │   │   │   ├── connections-registry.tsx
│   │   │   │   │   ├── constants.ts
│   │   │   │   │   ├── credential-key-ui.tsx
│   │   │   │   │   ├── custom-endpoints-settings.test.tsx
│   │   │   │   │   ├── custom-endpoints-settings.tsx
│   │   │   │   │   ├── env-credentials.tsx
│   │   │   │   │   ├── env-var-actions-menu.tsx
│   │   │   │   │   ├── fallback-models-field.test.tsx
│   │   │   │   │   ├── fallback-models-field.tsx
│   │   │   │   │   ├── field-copy.ts
│   │   │   │   │   ├── file-browser-setting.test.tsx
│   │   │   │   │   ├── gateway-settings.test.ts
│   │   │   │   │   ├── gateway-settings.test.tsx
│   │   │   │   │   ├── gateway-settings.tsx
│   │   │   │   │   ├── helpers.test.ts
│   │   │   │   │   ├── helpers.ts
│   │   │   │   │   ├── hud-modifier-settings.test.tsx
│   │   │   │   │   ├── hud-modifier-settings.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── keybind-settings.late-actions.test.tsx
│   │   │   │   │   ├── keybind-settings.tsx
│   │   │   │   │   ├── keys-settings.test.tsx
│   │   │   │   │   ├── keys-settings.tsx
│   │   │   │   │   ├── local-model-download-progress.test.tsx
│   │   │   │   │   ├── local-model-download-progress.tsx
│   │   │   │   │   ├── local-models-actions.ts
│   │   │   │   │   ├── local-models-browse.tsx
│   │   │   │   │   ├── local-models-hardware-section.tsx
│   │   │   │   │   ├── local-models-model-rows.tsx
│   │   │   │   │   ├── local-models-models-section.tsx
│   │   │   │   │   ├── local-models-owner.ts
│   │   │   │   │   ├── local-models-quickstart.tsx
│   │   │   │   │   ├── local-models-runtime-section.tsx
│   │   │   │   │   ├── local-models-settings.test.tsx
│   │   │   │   │   ├── local-models-settings.tsx
│   │   │   │   │   ├── managed-updates-section.tsx
│   │   │   │   │   ├── minimize-to-tray-setting.test.tsx
│   │   │   │   │   ├── minimize-to-tray-setting.tsx
│   │   │   │   │   ├── model-select.tsx
│   │   │   │   │   ├── model-settings.test.tsx
│   │   │   │   │   ├── model-settings.tsx
│   │   │   │   │   ├── moved-tabs.test.ts
│   │   │   │   │   ├── moved-tabs.ts
│   │   │   │   │   ├── notifications-settings.tsx
│   │   │   │   │   ├── other-subpages.ts
│   │   │   │   │   ├── pet-settings.tsx
│   │   │   │   │   ├── plugin-install-modal.test.tsx
│   │   │   │   │   ├── plugin-install-modal.tsx
│   │   │   │   │   ├── pool-limits-setting.tsx
│   │   │   │   │   ├── primitives.tsx
│   │   │   │   │   ├── profile-scope.test.tsx
│   │   │   │   │   ├── profile-scope.tsx
│   │   │   │   │   ├── providers-settings.terminal-disconnect.test.tsx
│   │   │   │   │   ├── providers-settings.test.tsx
│   │   │   │   │   ├── providers-settings.tsx
│   │   │   │   │   ├── quick-entry-settings.tsx
│   │   │   │   │   ├── screenshot-settings.test.tsx
│   │   │   │   │   ├── screenshot-settings.tsx
│   │   │   │   │   ├── searchable-select.test.tsx
│   │   │   │   │   ├── searchable-select.tsx
│   │   │   │   │   ├── sessions-settings.test.tsx
│   │   │   │   │   ├── sessions-settings.tsx
│   │   │   │   │   ├── settings-manifest.ts
│   │   │   │   │   ├── settings-search.test.ts
│   │   │   │   │   ├── settings-search.ts
│   │   │   │   │   ├── shared-metrics-settings.tsx
│   │   │   │   │   ├── ssh-host-selection.test.ts
│   │   │   │   │   ├── ssh-host-selection.ts
│   │   │   │   │   ├── stale-aux-dismissal.test.ts
│   │   │   │   │   ├── stale-aux-dismissal.ts
│   │   │   │   │   ├── subpage-navigation.tsx
│   │   │   │   │   ├── subpages.test.ts
│   │   │   │   │   ├── subpages.ts
│   │   │   │   │   ├── terminal-backend-panel.test.tsx
│   │   │   │   │   ├── terminal-backend-panel.tsx
│   │   │   │   │   ├── terminal-font-setting.test.tsx
│   │   │   │   │   ├── terminal-font-setting.tsx
│   │   │   │   │   ├── test-utils.ts
│   │   │   │   │   ├── toolset-config-panel.test.tsx
│   │   │   │   │   ├── toolset-config-panel.tsx
│   │   │   │   │   ├── types.ts
│   │   │   │   │   ├── uninstall-section.test.tsx
│   │   │   │   │   ├── uninstall-section.tsx
│   │   │   │   │   ├── use-deep-link-highlight.ts
│   │   │   │   │   ├── use-setting-deep-link.ts
│   │   │   │   │   ├── use-settings-search.ts
│   │   │   │   │   ├── vault-settings.owner.test.tsx
│   │   │   │   │   ├── vault-settings.test.tsx
│   │   │   │   │   ├── vault-settings.tsx
│   │   │   │   │   ├── voice-field-visible.test.ts
│   │   │   │   │   ├── voice-provider-fields.test.ts
│   │   │   │   │   ├── voice-provider-fields.tsx
│   │   │   │   │   └── with-active.test.ts
│   │   │   │   ├── shell/   # 39 files, 1 dirs
│   │   │   │   │   ├── hooks/   # 9 files
│   │   │   │   │   │   ├── use-context-breakdown.test.ts
│   │   │   │   │   │   ├── use-context-breakdown.ts
│   │   │   │   │   │   ├── use-overlay-routing.ts
│   │   │   │   │   │   ├── use-status-snapshot.test.ts
│   │   │   │   │   │   ├── use-status-snapshot.ts
│   │   │   │   │   │   ├── use-statusbar-items.lifecycle.test.tsx
│   │   │   │   │   │   ├── use-statusbar-items.test.tsx
│   │   │   │   │   │   ├── use-statusbar-items.tsx
│   │   │   │   │   │   └── use-window-controls-overlay-width.ts
│   │   │   │   │   ├── approval-mode-menu.test.tsx
│   │   │   │   │   ├── approval-mode-menu.tsx
│   │   │   │   │   ├── context-usage-panel.test.tsx
│   │   │   │   │   ├── context-usage-panel.tsx
│   │   │   │   │   ├── gateway-menu-panel.test.tsx
│   │   │   │   │   ├── gateway-menu-panel.tsx
│   │   │   │   │   ├── group-setter.ts
│   │   │   │   │   ├── model-catalog-menu.search-fold.test.tsx
│   │   │   │   │   ├── model-catalog-menu.test.tsx
│   │   │   │   │   ├── model-catalog-menu.tsx
│   │   │   │   │   ├── model-edit-submenu.test.tsx
│   │   │   │   │   ├── model-edit-submenu.tsx
│   │   │   │   │   ├── model-menu-panel.test.tsx
│   │   │   │   │   ├── model-menu-panel.tsx
│   │   │   │   │   ├── model-menu-row-decorations.tsx
│   │   │   │   │   ├── reasoning-menu-panel.tsx
│   │   │   │   │   ├── sidebar-label.tsx
│   │   │   │   │   ├── statusbar-context-menu.test.tsx
│   │   │   │   │   ├── statusbar-controls.tsx
│   │   │   │   │   ├── statusbar-visibility.test.tsx
│   │   │   │   │   ├── system-resources-statusbar.test.tsx
│   │   │   │   │   ├── system-resources-statusbar.tsx
│   │   │   │   │   ├── titlebar-controls.test.tsx
│   │   │   │   │   ├── titlebar-controls.tsx
│   │   │   │   │   ├── titlebar-icon.tsx
│   │   │   │   │   ├── titlebar.test.ts
│   │   │   │   │   ├── titlebar.ts
│   │   │   │   │   ├── use-model-menu-controller.ts
│   │   │   │   │   ├── wslg-window-controls.test.tsx
│   │   │   │   │   └── wslg-window-controls.tsx
│   │   │   │   ├── starmap/   # 21 files
│   │   │   │   │   ├── color.ts
│   │   │   │   │   ├── constants.ts
│   │   │   │   │   ├── context-menu-handle.ts
│   │   │   │   │   ├── geometry.ts
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── node-context-menu.test.tsx
│   │   │   │   │   ├── node-context-menu.tsx
│   │   │   │   │   ├── playback-hotkey.test.ts
│   │   │   │   │   ├── playback-hotkey.ts
│   │   │   │   │   ├── render.ts
│   │   │   │   │   ├── share-code.test.ts
│   │   │   │   │   ├── share-code.ts
│   │   │   │   │   ├── share-controls.test.tsx
│   │   │   │   │   ├── share-controls.tsx
│   │   │   │   │   ├── simulation.ts
│   │   │   │   │   ├── star-map-context-menu.test.tsx
│   │   │   │   │   ├── star-map.tsx
│   │   │   │   │   ├── text.ts
│   │   │   │   │   ├── time-axis.ts
│   │   │   │   │   ├── timeline.tsx
│   │   │   │   │   └── types.ts
│   │   │   │   ├── wake-indicator/   # 3 files
│   │   │   │   │   ├── wake-indicator-app.tsx
│   │   │   │   │   ├── wake-indicator-root.tsx
│   │   │   │   │   └── wake-indicator.css
│   │   │   │   ├── webhooks/   # 1 files
│   │   │   │   │   └── index.tsx
│   │   │   │   ├── floating-hud.ts
│   │   │   │   ├── index.tsx
│   │   │   │   ├── layout-constants.ts
│   │   │   │   ├── master-detail.tsx
│   │   │   │   ├── model-picker-overlay.test.tsx
│   │   │   │   ├── model-picker-overlay.tsx
│   │   │   │   ├── model-visibility-overlay.tsx
│   │   │   │   ├── open-session.test.ts
│   │   │   │   ├── open-session.ts
│   │   │   │   ├── page-search-shell.tsx
│   │   │   │   ├── retirement-view.test.tsx
│   │   │   │   ├── retirement-view.tsx
│   │   │   │   ├── routes.test.ts
│   │   │   │   ├── routes.titlebar-clusters.test.ts
│   │   │   │   ├── routes.ts
│   │   │   │   ├── routes.workspace-reveal.test.ts
│   │   │   │   ├── session-picker-overlay.tsx
│   │   │   │   ├── session-switcher.tsx
│   │   │   │   ├── types.ts
│   │   │   │   ├── updates-overlay.manual.test.tsx
│   │   │   │   └── updates-overlay.tsx
│   │   │   ├── assets/   # 4 files, 1 dirs
│   │   │   │   └── tiers/   # 4 files
│   │   │   │       ├── feature-automation.webp
│   │   │   │       ├── feature-connect.webp
│   │   │   │       ├── feature-memory.webp
│   │   │   │       └── feature-sandbox.webp
│   │   │   ├── components/   # 566 files, 12 dirs
│   │   │   │   ├── assistant-ui/   # 199 files, 4 dirs
│   │   │   │   │   ├── clarify/   # 12 files, 1 dirs
│   │   │   │   │   │   ├── core/   # 4 files
│   │   │   │   │   │   │   ├── choice-row.tsx
│   │   │   │   │   │   │   ├── question-block.tsx
│   │   │   │   │   │   │   ├── shell.tsx
│   │   │   │   │   │   │   └── use-clarify-keys.ts
│   │   │   │   │   │   ├── clarify-tool.test.tsx
│   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   ├── parse.ts
│   │   │   │   │   │   ├── pending.tsx
│   │   │   │   │   │   ├── settled.tsx
│   │   │   │   │   │   ├── submit-shortcut.ts
│   │   │   │   │   │   ├── undelivered-notice.tsx
│   │   │   │   │   │   └── use-undelivered.ts
│   │   │   │   │   ├── embeds/   # 35 files, 1 dirs
│   │   │   │   │   │   ├── providers/   # 11 files
│   │   │   │   │   │   │   ├── detect.test.ts
│   │   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   │   ├── instagram.ts
│   │   │   │   │   │   │   ├── maps.ts
│   │   │   │   │   │   │   ├── pinterest.ts
│   │   │   │   │   │   │   ├── spotify.ts
│   │   │   │   │   │   │   ├── tiktok.ts
│   │   │   │   │   │   │   ├── twitter.ts
│   │   │   │   │   │   │   ├── types.ts
│   │   │   │   │   │   │   ├── vimeo.ts
│   │   │   │   │   │   │   └── youtube.ts
│   │   │   │   │   │   ├── alert.test.tsx
│   │   │   │   │   │   ├── alert.tsx
│   │   │   │   │   │   ├── embed-consent.tsx
│   │   │   │   │   │   ├── embed-size.ts
│   │   │   │   │   │   ├── fail.tsx
│   │   │   │   │   │   ├── frame-embed.tsx
│   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   ├── listing-embed.tsx
│   │   │   │   │   │   ├── mermaid-embed.test.tsx
│   │   │   │   │   │   ├── mermaid-embed.tsx
│   │   │   │   │   │   ├── mermaid-render-cache.test.ts
│   │   │   │   │   │   ├── mermaid-render-cache.ts
│   │   │   │   │   │   ├── registry.tsx
│   │   │   │   │   │   ├── rich-boundary.tsx
│   │   │   │   │   │   ├── scroll-gate.tsx
│   │   │   │   │   │   ├── social-embed.test.tsx
│   │   │   │   │   │   ├── social-embed.tsx
│   │   │   │   │   │   ├── spotify-embed.tsx
│   │   │   │   │   │   ├── svg-embed.tsx
│   │   │   │   │   │   ├── types.ts
│   │   │   │   │   │   ├── url-embed.tsx
│   │   │   │   │   │   ├── use-is-dark.ts
│   │   │   │   │   │   ├── youtube-embed.test.tsx
│   │   │   │   │   │   └── youtube-embed.tsx
│   │   │   │   │   ├── thread/   # 87 files
│   │   │   │   │   │   ├── agent-avatar-cache.test.ts
│   │   │   │   │   │   ├── agent-delivery.test.tsx
│   │   │   │   │   │   ├── agent-delivery.tsx
│   │   │   │   │   │   ├── agent-message.test.tsx
│   │   │   │   │   │   ├── assistant-message.test.tsx
│   │   │   │   │   │   ├── assistant-message.tsx
│   │   │   │   │   │   ├── background-resume.test.tsx
│   │   │   │   │   │   ├── block-direction.test.tsx
│   │   │   │   │   │   ├── changed-files-card.tsx
│   │   │   │   │   │   ├── changed-files.ts
│   │   │   │   │   │   ├── content.test.ts
│   │   │   │   │   │   ├── content.ts
│   │   │   │   │   │   ├── double-click-reaction.test.tsx
│   │   │   │   │   │   ├── duplicate-activity-indicator.test.tsx
│   │   │   │   │   │   ├── edit-context.test.tsx
│   │   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   ├── inter-agent-collapse.test.tsx
│   │   │   │   │   │   ├── list-auto-show-earlier.test.tsx
│   │   │   │   │   │   ├── list-restore-composer-resize.test.tsx
│   │   │   │   │   │   ├── list-session-scroll.test.tsx
│   │   │   │   │   │   ├── list.test.ts
│   │   │   │   │   │   ├── list.tsx
│   │   │   │   │   │   ├── message-hover-time.tsx
│   │   │   │   │   │   ├── message-parts-connectors.test.tsx
│   │   │   │   │   │   ├── message-parts.tsx
│   │   │   │   │   │   ├── message-reactions.tsx
│   │   │   │   │   │   ├── preview-embeds.test.tsx
│   │   │   │   │   │   ├── process-notification.test.tsx
│   │   │   │   │   │   ├── reaction-picker-focus-follow.test.tsx
│   │   │   │   │   │   ├── response-copy-scope.test.tsx
│   │   │   │   │   │   ├── response-group.test.tsx
│   │   │   │   │   │   ├── response-group.tsx
│   │   │   │   │   │   ├── sealed-tool-parts.test.tsx
│   │   │   │   │   │   ├── session-switching.ts
│   │   │   │   │   │   ├── should-auto-show-earlier.test.ts
│   │   │   │   │   │   ├── status-invalidation-scope.test.tsx
│   │   │   │   │   │   ├── status-tail-only.test.tsx
│   │   │   │   │   │   ├── status.test.tsx
│   │   │   │   │   │   ├── status.tsx
│   │   │   │   │   │   ├── stream-settled-renders.test.tsx
│   │   │   │   │   │   ├── streaming.test.tsx
│   │   │   │   │   │   ├── system-message.test.tsx
│   │   │   │   │   │   ├── system-message.tsx
│   │   │   │   │   │   ├── text-direction.test.tsx
│   │   │   │   │   │   ├── thread-message-index.test.ts
│   │   │   │   │   │   ├── thread-message-index.ts
│   │   │   │   │   │   ├── timeline-data.test.ts
│   │   │   │   │   │   ├── timeline-data.ts
│   │   │   │   │   │   ├── timeline-idle.test.tsx
│   │   │   │   │   │   ├── timeline-index.test.ts
│   │   │   │   │   │   ├── timeline-index.ts
│   │   │   │   │   │   ├── timeline-position.test.tsx
│   │   │   │   │   │   ├── timeline-position.ts
│   │   │   │   │   │   ├── timeline-rail.test.tsx
│   │   │   │   │   │   ├── timeline-rail.tsx
│   │   │   │   │   │   ├── timeline-timestamp.test.tsx
│   │   │   │   │   │   ├── timeline-timestamp.tsx
│   │   │   │   │   │   ├── timeline.css
│   │   │   │   │   │   ├── timeline.test.ts
│   │   │   │   │   │   ├── timeline.tsx
│   │   │   │   │   │   ├── timestamp.test.ts
│   │   │   │   │   │   ├── timestamp.ts
│   │   │   │   │   │   ├── transcript-window.test.ts
│   │   │   │   │   │   ├── transcript-window.tsx
│   │   │   │   │   │   ├── turn-activity.test.ts
│   │   │   │   │   │   ├── turn-activity.ts
│   │   │   │   │   │   ├── turn-gap-indicator.test.tsx
│   │   │   │   │   │   ├── types.ts
│   │   │   │   │   │   ├── use-message-reactions.ts
│   │   │   │   │   │   ├── use-messages-below-perf.test.ts
│   │   │   │   │   │   ├── use-messages-below.test.tsx
│   │   │   │   │   │   ├── use-messages-below.ts
│   │   │   │   │   │   ├── use-sticky-prompt-clip.test.tsx
│   │   │   │   │   │   ├── use-sticky-prompt-clip.ts
│   │   │   │   │   │   ├── use-timeline-history.test.tsx
│   │   │   │   │   │   ├── use-timeline-history.ts
│   │   │   │   │   │   ├── use-timeline-reveal.test.tsx
│   │   │   │   │   │   ├── use-timeline-reveal.ts
│   │   │   │   │   │   ├── user-edit-composer.tsx
│   │   │   │   │   │   ├── user-message-edit-gesture.test.tsx
│   │   │   │   │   │   ├── user-message-edit-shared-composer.test.tsx
│   │   │   │   │   │   ├── user-message-edit-undo-cut-drag.test.tsx
│   │   │   │   │   │   ├── user-message-edit.test.tsx
│   │   │   │   │   │   ├── user-message-text.test.tsx
│   │   │   │   │   │   ├── user-message-text.tsx
│   │   │   │   │   │   └── user-message.tsx
│   │   │   │   │   ├── tool/   # 25 files, 1 dirs
│   │   │   │   │   │   ├── fallback-model/   # 4 files
│   │   │   │   │   │   │   ├── format.ts
│   │   │   │   │   │   │   ├── index.ts
│   │   │   │   │   │   │   ├── targets.ts
│   │   │   │   │   │   │   └── types.ts
│   │   │   │   │   │   ├── approval-activity.ts
│   │   │   │   │   │   ├── approval.test.tsx
│   │   │   │   │   │   ├── approval.tsx
│   │   │   │   │   │   ├── delegate-model.test.ts
│   │   │   │   │   │   ├── delegate-model.ts
│   │   │   │   │   │   ├── delegate.test.tsx
│   │   │   │   │   │   ├── delegate.tsx
│   │   │   │   │   │   ├── fallback-model.test.ts
│   │   │   │   │   │   ├── fallback-preview-scope.test.tsx
│   │   │   │   │   │   ├── fallback-vision-image.test.tsx
│   │   │   │   │   │   ├── fallback.test.ts
│   │   │   │   │   │   ├── fallback.tsx
│   │   │   │   │   │   ├── hide-code-diffs.test.tsx
│   │   │   │   │   │   ├── inline-edit-persistence.test.tsx
│   │   │   │   │   │   ├── run-summary.test.ts
│   │   │   │   │   │   ├── run-summary.ts
│   │   │   │   │   │   ├── run-ticker.tsx
│   │   │   │   │   │   ├── skill-activity.test.ts
│   │   │   │   │   │   ├── skill-activity.ts
│   │   │   │   │   │   ├── tool-feed-chrome.test.tsx
│   │   │   │   │   │   └── tool-group.test.tsx
│   │   │   │   │   ├── ansi-text.tsx
│   │   │   │   │   ├── artifact-card.tsx
│   │   │   │   │   ├── ask-directive.tsx
│   │   │   │   │   ├── catalog-advanced-dialog.tsx
│   │   │   │   │   ├── catalog-install-tool.test.tsx
│   │   │   │   │   ├── catalog-install-tool.tsx
│   │   │   │   │   ├── chat-empty-slot.test.tsx
│   │   │   │   │   ├── chat-empty-slot.tsx
│   │   │   │   │   ├── connector-tool.test.tsx
│   │   │   │   │   ├── connector-tool.tsx
│   │   │   │   │   ├── directive-blob-image.test.tsx
│   │   │   │   │   ├── directive-chip-links.test.tsx
│   │   │   │   │   ├── directive-text.test.ts
│   │   │   │   │   ├── directive-text.tsx
│   │   │   │   │   ├── inline-preview-directive.test.ts
│   │   │   │   │   ├── inline-preview-directive.tsx
│   │   │   │   │   ├── markdown-table.tsx
│   │   │   │   │   ├── markdown-text.artifacts.test.tsx
│   │   │   │   │   ├── markdown-text.bare-url.test.tsx
│   │   │   │   │   ├── markdown-text.filelinks.test.tsx
│   │   │   │   │   ├── markdown-text.linklabels.test.tsx
│   │   │   │   │   ├── markdown-text.media-md.test.tsx
│   │   │   │   │   ├── markdown-text.media.test.tsx
│   │   │   │   │   ├── markdown-text.overflow.test.tsx
│   │   │   │   │   ├── markdown-text.prose-safety.test.tsx
│   │   │   │   │   ├── markdown-text.reasoning.test.tsx
│   │   │   │   │   ├── markdown-text.session.test.tsx
│   │   │   │   │   ├── markdown-text.test.ts
│   │   │   │   │   ├── markdown-text.tsx
│   │   │   │   │   ├── mcp-setup-tool.test.tsx
│   │   │   │   │   ├── mcp-setup-tool.tsx
│   │   │   │   │   ├── message-render-boundary.test.tsx
│   │   │   │   │   ├── message-render-boundary.tsx
│   │   │   │   │   ├── reference-kinds.ts
│   │   │   │   │   ├── session-ref-open.test.tsx
│   │   │   │   │   ├── test-utils.tsx
│   │   │   │   │   ├── thread-remount.test.tsx
│   │   │   │   │   ├── tooltip-icon-button.tsx
│   │   │   │   │   ├── transcript-directive.test.tsx
│   │   │   │   │   └── transcript-directive.tsx
│   │   │   │   ├── chat/   # 58 files
│   │   │   │   │   ├── activity-timer-text.tsx
│   │   │   │   │   ├── activity-timer.test.tsx
│   │   │   │   │   ├── activity-timer.ts
│   │   │   │   │   ├── code-card.tsx
│   │   │   │   │   ├── code-editor-theme.ts
│   │   │   │   │   ├── code-editor.tsx
│   │   │   │   │   ├── compact-markdown.overflow.test.tsx
│   │   │   │   │   ├── compact-markdown.tsx
│   │   │   │   │   ├── composer-dock.ts
│   │   │   │   │   ├── diff-lines.test.tsx
│   │   │   │   │   ├── diff-lines.tsx
│   │   │   │   │   ├── disclosure-row.tsx
│   │   │   │   │   ├── expandable-block.test.tsx
│   │   │   │   │   ├── expandable-block.tsx
│   │   │   │   │   ├── fixed-row-window.ts
│   │   │   │   │   ├── generated-image-result.tsx
│   │   │   │   │   ├── image-generation-placeholder.test.tsx
│   │   │   │   │   ├── image-generation-placeholder.tsx
│   │   │   │   │   ├── image-geometry.test.tsx
│   │   │   │   │   ├── intro-copy.jsonl
│   │   │   │   │   ├── intro.test.tsx
│   │   │   │   │   ├── intro.tsx
│   │   │   │   │   ├── json-document-editor.tsx
│   │   │   │   │   ├── log-search.tsx
│   │   │   │   │   ├── log-tail.test.tsx
│   │   │   │   │   ├── log-tail.tsx
│   │   │   │   │   ├── preview-attachment.test.tsx
│   │   │   │   │   ├── preview-attachment.tsx
│   │   │   │   │   ├── scaffold-row.tsx
│   │   │   │   │   ├── shiki-block.test.tsx
│   │   │   │   │   ├── shiki-block.tsx
│   │   │   │   │   ├── shiki-chunk-boundary.tsx
│   │   │   │   │   ├── shiki-config.ts
│   │   │   │   │   ├── shiki-highlight-cache.test.ts
│   │   │   │   │   ├── shiki-highlight-cache.ts
│   │   │   │   │   ├── shiki-highlighter.test.ts
│   │   │   │   │   ├── shiki-highlighter.test.tsx
│   │   │   │   │   ├── shiki-highlighter.tsx
│   │   │   │   │   ├── shiki-plain.tsx
│   │   │   │   │   ├── skeletons.tsx
│   │   │   │   │   ├── stable-text.tsx
│   │   │   │   │   ├── status-control-row.tsx
│   │   │   │   │   ├── status-dismiss-button.tsx
│   │   │   │   │   ├── status-pending-icon.tsx
│   │   │   │   │   ├── status-row.test.tsx
│   │   │   │   │   ├── status-row.tsx
│   │   │   │   │   ├── status-section.tsx
│   │   │   │   │   ├── status-stack.css
│   │   │   │   │   ├── syntax-diff.tsx
│   │   │   │   │   ├── terminal-output.tsx
│   │   │   │   │   ├── transcript-video.test.tsx
│   │   │   │   │   ├── transcript-video.tsx
│   │   │   │   │   ├── vibe-hearts.test.ts
│   │   │   │   │   ├── vibe-hearts.tsx
│   │   │   │   │   ├── widget-shell.ts
│   │   │   │   │   ├── wordmark.tsx
│   │   │   │   │   ├── zoomable-image.test.tsx
│   │   │   │   │   └── zoomable-image.tsx
│   │   │   │   ├── free-tier/   # 4 files
│   │   │   │   │   ├── notice-owner.test.tsx
│   │   │   │   │   ├── notice-strip.tsx
│   │   │   │   │   ├── sign-in-dialog.test.tsx
│   │   │   │   │   └── sign-in-dialog.tsx
│   │   │   │   ├── onboarding/   # 10 files
│   │   │   │   │   ├── flow.test.tsx
│   │   │   │   │   ├── flow.tsx
│   │   │   │   │   ├── free-tier-intro.test.ts
│   │   │   │   │   ├── free-tier-setup-notice.test.tsx
│   │   │   │   │   ├── free-tier-setup-notice.tsx
│   │   │   │   │   ├── glyph.tsx
│   │   │   │   │   ├── index.test.tsx
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── providers.tsx
│   │   │   │   │   └── skip-gate.test.tsx
│   │   │   │   ├── onboarding-chat/   # 15 files, 1 dirs
│   │   │   │   │   ├── cards/   # 3 files
│   │   │   │   │   │   ├── build.tsx
│   │   │   │   │   │   ├── frame.tsx
│   │   │   │   │   │   └── setup.tsx
│   │   │   │   │   ├── assembly.ts
│   │   │   │   │   ├── chip.tsx
│   │   │   │   │   ├── directive.tsx
│   │   │   │   │   ├── first-build.ts
│   │   │   │   │   ├── gate.tsx
│   │   │   │   │   ├── guide-loading.css
│   │   │   │   │   ├── guide-loading.tsx
│   │   │   │   │   ├── options.tsx
│   │   │   │   │   ├── persisted-handoff.ts
│   │   │   │   │   ├── setup-profile.ts
│   │   │   │   │   ├── signpost.ts
│   │   │   │   │   └── skip.tsx
│   │   │   │   ├── pane-shell/   # 81 files, 1 dirs
│   │   │   │   │   ├── tree/   # 71 files, 1 dirs
│   │   │   │   │   │   ├── renderer/   # 34 files
│   │   │   │   │   │   │   ├── collapse-restore-affordance.test.tsx
│   │   │   │   │   │   │   ├── drag-session.ts
│   │   │   │   │   │   │   ├── edit-bar.tsx
│   │   │   │   │   │   │   ├── floating-mode-memory.test.tsx
│   │   │   │   │   │   │   ├── floating-panes.test.tsx
│   │   │   │   │   │   │   ├── floating-panes.tsx
│   │   │   │   │   │   │   ├── floating-rect.test.ts
│   │   │   │   │   │   │   ├── floating-rect.ts
│   │   │   │   │   │   │   ├── index.tsx
│   │   │   │   │   │   │   ├── keep-alive-panes.test.tsx
│   │   │   │   │   │   │   ├── keep-alive-panes.tsx
│   │   │   │   │   │   │   ├── layout-picker.tsx
│   │   │   │   │   │   │   ├── main-placement-floor.test.tsx
│   │   │   │   │   │   │   ├── narrow-overlays.test.tsx
│   │   │   │   │   │   │   ├── narrow-overlays.tsx
│   │   │   │   │   │   │   ├── pane-body.tsx
│   │   │   │   │   │   │   ├── panel-titlebar-lifecycle.test.tsx
│   │   │   │   │   │   │   ├── panel-titlebar.test.tsx
│   │   │   │   │   │   │   ├── panel-titlebar.ts
│   │   │   │   │   │   │   ├── strip-visibility.test.ts
│   │   │   │   │   │   │   ├── strip-visibility.ts
│   │   │   │   │   │   │   ├── tab-close-affordance.test.tsx
│   │   │   │   │   │   │   ├── tab-strip-hide.test.tsx
│   │   │   │   │   │   │   ├── tab-strip-scroll.test.ts
│   │   │   │   │   │   │   ├── tab-strip-scroll.ts
│   │   │   │   │   │   │   ├── tool-panel-close.test.tsx
│   │   │   │   │   │   │   ├── track-model-absorber.test.ts
│   │   │   │   │   │   │   ├── track-model.ts
│   │   │   │   │   │   │   ├── tree-group.test.tsx
│   │   │   │   │   │   │   ├── tree-group.tsx
│   │   │   │   │   │   │   ├── tree-node.tsx
│   │   │   │   │   │   │   ├── tree-split-cascade-resize.test.tsx
│   │   │   │   │   │   │   ├── tree-split-sash-preview.test.tsx
│   │   │   │   │   │   │   └── tree-split.tsx
│   │   │   │   │   │   ├── dock-enforce.test.ts
│   │   │   │   │   │   ├── docked-width-churn.probe.test.ts
│   │   │   │   │   │   ├── floating-adoption.test.ts
│   │   │   │   │   │   ├── focus-tab-hijack.test.ts
│   │   │   │   │   │   ├── focused-session-tab.test.ts
│   │   │   │   │   │   ├── grid-model.ts
│   │   │   │   │   │   ├── grid-to-tree.ts
│   │   │   │   │   │   ├── hide-only-strip-tabs.test.ts
│   │   │   │   │   │   ├── hovered-zone-tabs.test.ts
│   │   │   │   │   │   ├── lone-chat-sibling-zone.test.ts
│   │   │   │   │   │   ├── mode-layout-memory.test.ts
│   │   │   │   │   │   ├── model.ts
│   │   │   │   │   │   ├── multi-tab-drag.test.ts
│   │   │   │   │   │   ├── pane-reload-share.test.ts
│   │   │   │   │   │   ├── pane-reload.test.ts
│   │   │   │   │   │   ├── pane-share-memory.test.ts
│   │   │   │   │   │   ├── pane-toggle-visibility.test.ts
│   │   │   │   │   │   ├── parked-panes.ts
│   │   │   │   │   │   ├── plugin-pane-close.test.ts
│   │   │   │   │   │   ├── preset-tree.test.ts
│   │   │   │   │   │   ├── preset-tree.ts
│   │   │   │   │   │   ├── presets.test.ts
│   │   │   │   │   │   ├── presets.ts
│   │   │   │   │   │   ├── reactive-unhide.test.ts
│   │   │   │   │   │   ├── remove-pane.test.ts
│   │   │   │   │   │   ├── resting-presets.test.ts
│   │   │   │   │   │   ├── store.ts
│   │   │   │   │   │   ├── tab-key-hint-state.ts
│   │   │   │   │   │   ├── tab-key-hints.test.tsx
│   │   │   │   │   │   ├── tab-key-hints.tsx
│   │   │   │   │   │   ├── tab-selection.ts
│   │   │   │   │   │   ├── tab-slot-shown.test.ts
│   │   │   │   │   │   ├── tabstrip-migration.test.ts
│   │   │   │   │   │   ├── tool-pane-toggle.test.ts
│   │   │   │   │   │   ├── zone-editor-split-preview.test.tsx
│   │   │   │   │   │   ├── zone-editor.tsx
│   │   │   │   │   │   └── zones-engine.ts
│   │   │   │   │   ├── edit-mode.test.ts
│   │   │   │   │   ├── edit-mode.tsx
│   │   │   │   │   ├── geometry.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── pane-lifecycle.test.ts
│   │   │   │   │   ├── pane-lifecycle.ts
│   │   │   │   │   ├── pane-visibility.test.ts
│   │   │   │   │   ├── pane-visibility.ts
│   │   │   │   │   ├── workspace-scope.test.ts
│   │   │   │   │   └── workspace-scope.ts
│   │   │   │   ├── particles/   # 2 files
│   │   │   │   │   ├── particle-field.css
│   │   │   │   │   └── particle-field.tsx
│   │   │   │   ├── pet/   # 18 files
│   │   │   │   │   ├── floating-pet.tsx
│   │   │   │   │   ├── pet-bubble.tsx
│   │   │   │   │   ├── pet-egg-hatch.tsx
│   │   │   │   │   ├── pet-egg-sheet.png
│   │   │   │   │   ├── pet-info-poll.ts
│   │   │   │   │   ├── pet-sprite.test.tsx
│   │   │   │   │   ├── pet-sprite.tsx
│   │   │   │   │   ├── pet-star-shower.tsx
│   │   │   │   │   ├── pet-thumb.tsx
│   │   │   │   │   ├── pixel-egg-sprite.test.tsx
│   │   │   │   │   ├── pixel-egg-sprite.tsx
│   │   │   │   │   ├── roam-behavior.test.ts
│   │   │   │   │   ├── roam-behavior.ts
│   │   │   │   │   ├── roam-geometry.test.ts
│   │   │   │   │   ├── roam-geometry.ts
│   │   │   │   │   ├── use-pet-roam.test.tsx
│   │   │   │   │   ├── use-pet-roam.ts
│   │   │   │   │   └── use-pet-zoom-gesture.ts
│   │   │   │   ├── remote-setup/   # 7 files
│   │   │   │   │   ├── fields.tsx
│   │   │   │   │   ├── first-run.tsx
│   │   │   │   │   ├── use-remote-connection-test.ts
│   │   │   │   │   ├── use-remote-oauth.ts
│   │   │   │   │   ├── use-remote-probe.ts
│   │   │   │   │   ├── use-remote-setup.test.tsx
│   │   │   │   │   └── use-remote-setup.ts
│   │   │   │   ├── shared-metrics/   # 3 files
│   │   │   │   │   ├── consent-dialog.test.tsx
│   │   │   │   │   ├── consent-dialog.tsx
│   │   │   │   │   └── consent-strip.tsx
│   │   │   │   ├── tips/   # 10 files
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   ├── local-runtime-update-offer.test.tsx
│   │   │   │   │   ├── local-runtime-update-offer.ts
│   │   │   │   │   ├── local-setup-offer.test.ts
│   │   │   │   │   ├── local-setup-offer.ts
│   │   │   │   │   ├── tip-bubble.tsx
│   │   │   │   │   ├── tips.css
│   │   │   │   │   ├── tutorial-lifetime.test.tsx
│   │   │   │   │   ├── use-tip-rotation.test.tsx
│   │   │   │   │   └── use-tip-rotation.ts
│   │   │   │   ├── ui/   # 106 files, 1 dirs
│   │   │   │   │   ├── __tests__/   # 1 files
│   │   │   │   │   │   └── no-native-title.test.ts
│   │   │   │   │   ├── action-status.tsx
│   │   │   │   │   ├── actions-menu.test.tsx
│   │   │   │   │   ├── actions-menu.tsx
│   │   │   │   │   ├── alert.tsx
│   │   │   │   │   ├── avatar-chip.test.tsx
│   │   │   │   │   ├── avatar-chip.tsx
│   │   │   │   │   ├── badge.tsx
│   │   │   │   │   ├── button.tsx
│   │   │   │   │   ├── card-stack.test.tsx
│   │   │   │   │   ├── card-stack.tsx
│   │   │   │   │   ├── checkbox.tsx
│   │   │   │   │   ├── codicon.tsx
│   │   │   │   │   ├── color-swatches.tsx
│   │   │   │   │   ├── command.tsx
│   │   │   │   │   ├── confirm-dialog-unmount.test.tsx
│   │   │   │   │   ├── confirm-dialog.test.tsx
│   │   │   │   │   ├── confirm-dialog.tsx
│   │   │   │   │   ├── connector-card.test.tsx
│   │   │   │   │   ├── connector-card.tsx
│   │   │   │   │   ├── connector-logo.tsx
│   │   │   │   │   ├── context-menu.tsx
│   │   │   │   │   ├── control.ts
│   │   │   │   │   ├── copy-button.tsx
│   │   │   │   │   ├── decode-text.test.tsx
│   │   │   │   │   ├── decode-text.tsx
│   │   │   │   │   ├── dialog-dismiss-repro.test.tsx
│   │   │   │   │   ├── dialog-portal-context.ts
│   │   │   │   │   ├── dialog.test.tsx
│   │   │   │   │   ├── dialog.tsx
│   │   │   │   │   ├── diff-count.tsx
│   │   │   │   │   ├── disclosure-caret.tsx
│   │   │   │   │   ├── drop-affordance.tsx
│   │   │   │   │   ├── dropdown-menu.test.tsx
│   │   │   │   │   ├── dropdown-menu.tsx
│   │   │   │   │   ├── empty-state.tsx
│   │   │   │   │   ├── error-state.tsx
│   │   │   │   │   ├── fade-scroll.test.ts
│   │   │   │   │   ├── fade-scroll.tsx
│   │   │   │   │   ├── fade-text.tsx
│   │   │   │   │   ├── fan-menu-tooltip.test.tsx
│   │   │   │   │   ├── fan-menu.test.ts
│   │   │   │   │   ├── fan-menu.tsx
│   │   │   │   │   ├── favicon.tsx
│   │   │   │   │   ├── field.tsx
│   │   │   │   │   ├── file-type-icon.tsx
│   │   │   │   │   ├── generate-button.tsx
│   │   │   │   │   ├── glyph-spinner.css
│   │   │   │   │   ├── glyph-spinner.test.tsx
│   │   │   │   │   ├── glyph-spinner.tsx
│   │   │   │   │   ├── highlight-matches-model.test.tsx
│   │   │   │   │   ├── highlight-matches.test.tsx
│   │   │   │   │   ├── highlight-matches.tsx
│   │   │   │   │   ├── input.test.tsx
│   │   │   │   │   ├── input.tsx
│   │   │   │   │   ├── kbd.tsx
│   │   │   │   │   ├── keyboard-first.test.ts
│   │   │   │   │   ├── keyboard-first.ts
│   │   │   │   │   ├── loader.tsx
│   │   │   │   │   ├── log-view.tsx
│   │   │   │   │   ├── menu.ts
│   │   │   │   │   ├── pagination.tsx
│   │   │   │   │   ├── pane-tab.test.tsx
│   │   │   │   │   ├── pane-tab.tsx
│   │   │   │   │   ├── popover.tsx
│   │   │   │   │   ├── profile-glyph.test.tsx
│   │   │   │   │   ├── profile-glyph.tsx
│   │   │   │   │   ├── progress.tsx
│   │   │   │   │   ├── row-button.test.tsx
│   │   │   │   │   ├── row-button.tsx
│   │   │   │   │   ├── sandboxed-frame.test.tsx
│   │   │   │   │   ├── sandboxed-frame.tsx
│   │   │   │   │   ├── sanitized-input.tsx
│   │   │   │   │   ├── scroll-area.tsx
│   │   │   │   │   ├── search-field.test.tsx
│   │   │   │   │   ├── search-field.tsx
│   │   │   │   │   ├── segmented-control.tsx
│   │   │   │   │   ├── select.tsx
│   │   │   │   │   ├── separator.tsx
│   │   │   │   │   ├── setup-field-list.tsx
│   │   │   │   │   ├── setup-form-dialog.tsx
│   │   │   │   │   ├── sheet.tsx
│   │   │   │   │   ├── sidebar.tsx
│   │   │   │   │   ├── skeleton.tsx
│   │   │   │   │   ├── slider.tsx
│   │   │   │   │   ├── split-button.tsx
│   │   │   │   │   ├── status-pulse.test.tsx
│   │   │   │   │   ├── status-pulse.tsx
│   │   │   │   │   ├── switch.tsx
│   │   │   │   │   ├── tab-dropdown.tsx
│   │   │   │   │   ├── tabs.tsx
│   │   │   │   │   ├── text-tab.tsx
│   │   │   │   │   ├── textarea.tsx
│   │   │   │   │   ├── title-menu-trigger.tsx
│   │   │   │   │   ├── tool-icon.tsx
│   │   │   │   │   ├── tooltip-pane-layout.test.tsx
│   │   │   │   │   ├── tooltip-placement.test.tsx
│   │   │   │   │   ├── tooltip-placement.ts
│   │   │   │   │   ├── tooltip-rail-edge.test.tsx
│   │   │   │   │   ├── tooltip.css
│   │   │   │   │   ├── tooltip.test.tsx
│   │   │   │   │   ├── tooltip.tsx
│   │   │   │   │   ├── use-zoom-pan.ts
│   │   │   │   │   ├── zoomable-fit.test.tsx
│   │   │   │   │   ├── zoomable.test.tsx
│   │   │   │   │   └── zoomable.tsx
│   │   │   │   ├── Backdrop.tsx
│   │   │   │   ├── billing-banner.tsx
│   │   │   │   ├── boot-failure-cause.test.ts
│   │   │   │   ├── boot-failure-cause.ts
│   │   │   │   ├── boot-failure-overlay.test.tsx
│   │   │   │   ├── boot-failure-overlay.tsx
│   │   │   │   ├── boot-failure-reauth.test.ts
│   │   │   │   ├── boot-failure-reauth.ts
│   │   │   │   ├── brand-mark.tsx
│   │   │   │   ├── confirm-host.test.tsx
│   │   │   │   ├── confirm-host.tsx
│   │   │   │   ├── desktop-install-local-card.ts
│   │   │   │   ├── desktop-install-overlay.test.tsx
│   │   │   │   ├── desktop-install-overlay.tsx
│   │   │   │   ├── error-boundary.test.tsx
│   │   │   │   ├── error-boundary.tsx
│   │   │   │   ├── external-open-failed-dialog.test.tsx
│   │   │   │   ├── external-open-failed-dialog.tsx
│   │   │   │   ├── find-bar.test.tsx
│   │   │   │   ├── find-bar.tsx
│   │   │   │   ├── gateway-connecting-overlay.test.tsx
│   │   │   │   ├── gateway-connecting-overlay.tsx
│   │   │   │   ├── haptics-provider.registration.test.tsx
│   │   │   │   ├── haptics-provider.test.tsx
│   │   │   │   ├── haptics-provider.tsx
│   │   │   │   ├── idle-mount.test.tsx
│   │   │   │   ├── idle-mount.tsx
│   │   │   │   ├── language-switcher.test.tsx
│   │   │   │   ├── language-switcher.tsx
│   │   │   │   ├── model-picker.test.tsx
│   │   │   │   ├── model-picker.tsx
│   │   │   │   ├── model-visibility-dialog.test.tsx
│   │   │   │   ├── model-visibility-dialog.tsx
│   │   │   │   ├── notifications.test.tsx
│   │   │   │   ├── notifications.tsx
│   │   │   │   ├── overlay-error-boundary.tsx
│   │   │   │   ├── page-loader.tsx
│   │   │   │   ├── prompt-overlays.test.tsx
│   │   │   │   ├── prompt-overlays.tsx
│   │   │   │   ├── prompt-overlays.vault-code.test.tsx
│   │   │   │   ├── prompt-overlays.vault-save-login.test.tsx
│   │   │   │   ├── prompt-overlays.vault-unlock.test.tsx
│   │   │   │   ├── remote-display-banner.tsx
│   │   │   │   ├── send-diagnostics-dialog.tsx
│   │   │   │   ├── session-picker.tsx
│   │   │   │   ├── status-dot.tsx
│   │   │   │   ├── sync-status-card.test.tsx
│   │   │   │   ├── sync-status-card.tsx
│   │   │   │   ├── sync-status.ts
│   │   │   │   ├── update-status.test.tsx
│   │   │   │   ├── update-status.tsx
│   │   │   │   ├── version-details.test.tsx
│   │   │   │   └── version-details.tsx
│   │   │   ├── contrib/   # 19 files, 1 dirs
│   │   │   │   ├── react/   # 5 files
│   │   │   │   │   ├── boundary.tsx
│   │   │   │   │   ├── contribute.tsx
│   │   │   │   │   ├── slot.test.tsx
│   │   │   │   │   ├── slot.tsx
│   │   │   │   │   └── use-contributions.ts
│   │   │   │   ├── events.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── kanban-i18n.test.tsx
│   │   │   │   ├── plugin.test.ts
│   │   │   │   ├── plugin.ts
│   │   │   │   ├── plugins-store.ts
│   │   │   │   ├── plugins.ts
│   │   │   │   ├── radio-artist-links.test.ts
│   │   │   │   ├── radio-plugin.test.ts
│   │   │   │   ├── registry.test.ts
│   │   │   │   ├── registry.ts
│   │   │   │   ├── runtime-loader.test.ts
│   │   │   │   ├── runtime-loader.ts
│   │   │   │   └── types.ts
│   │   │   ├── debug/   # 10 files
│   │   │   │   ├── README.md
│   │   │   │   ├── atom-churn.ts
│   │   │   │   ├── dev-only.noop.ts
│   │   │   │   ├── dev-only.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── perf-live.ts
│   │   │   │   ├── render-counter.ts
│   │   │   │   ├── right-pane-events.ts
│   │   │   │   ├── right-pane-probe.ts
│   │   │   │   └── watched-atoms.ts
│   │   │   ├── fonts/   # 3 files
│   │   │   │   ├── JetBrainsMono-Bold.woff2
│   │   │   │   ├── JetBrainsMono-Italic.woff2
│   │   │   │   └── JetBrainsMono-Regular.woff2
│   │   │   ├── hooks/   # 11 files
│   │   │   │   ├── use-delayed-true.ts
│   │   │   │   ├── use-grab-scroll.ts
│   │   │   │   ├── use-image-download.test.ts
│   │   │   │   ├── use-image-download.ts
│   │   │   │   ├── use-media-image.test.tsx
│   │   │   │   ├── use-media-image.ts
│   │   │   │   ├── use-media-query.ts
│   │   │   │   ├── use-mobile.ts
│   │   │   │   ├── use-resize-observer.ts
│   │   │   │   ├── use-theme-epoch.ts
│   │   │   │   └── use-viewed-interval.ts
│   │   │   ├── i18n/   # 60 files
│   │   │   │   ├── ar.ts
│   │   │   │   ├── ar_artifacts.ts
│   │   │   │   ├── ar_assistant.ts
│   │   │   │   ├── ar_boot.ts
│   │   │   │   ├── ar_capabilities.ts
│   │   │   │   ├── ar_chat.ts
│   │   │   │   ├── ar_chrome.ts
│   │   │   │   ├── ar_command_center.ts
│   │   │   │   ├── ar_common.ts
│   │   │   │   ├── ar_connectors.ts
│   │   │   │   ├── ar_diagnostics.ts
│   │   │   │   ├── ar_settings.ts
│   │   │   │   ├── backend-packs.test.ts
│   │   │   │   ├── backend-packs.ts
│   │   │   │   ├── bots-advanced.test.tsx
│   │   │   │   ├── bots-cron.test.tsx
│   │   │   │   ├── bots-editor.test.tsx
│   │   │   │   ├── catalog-completeness.test.ts
│   │   │   │   ├── catalog.ts
│   │   │   │   ├── context.test.tsx
│   │   │   │   ├── context.tsx
│   │   │   │   ├── de.ts
│   │   │   │   ├── define-locale.ts
│   │   │   │   ├── en.ts
│   │   │   │   ├── es.ts
│   │   │   │   ├── fr.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── intro-de.ts
│   │   │   │   ├── intro-es.ts
│   │   │   │   ├── intro-fr.ts
│   │   │   │   ├── intro-ja.ts
│   │   │   │   ├── intro-zh-hant.ts
│   │   │   │   ├── intro-zh.ts
│   │   │   │   ├── ja.ts
│   │   │   │   ├── languages.test.ts
│   │   │   │   ├── languages.ts
│   │   │   │   ├── localized-tab-title.tsx
│   │   │   │   ├── plugin-i18n.test.tsx
│   │   │   │   ├── plugin-i18n.ts
│   │   │   │   ├── profile-locale.test.tsx
│   │   │   │   ├── profile-provider.tsx
│   │   │   │   ├── registry.test.ts
│   │   │   │   ├── registry.ts
│   │   │   │   ├── ru.ts
│   │   │   │   ├── runtime.test.ts
│   │   │   │   ├── runtime.ts
│   │   │   │   ├── types.ts
│   │   │   │   ├── zh-hant.ts
│   │   │   │   ├── zh-hant_artifacts.ts
│   │   │   │   ├── zh-hant_assistant.ts
│   │   │   │   ├── zh-hant_boot.ts
│   │   │   │   ├── zh-hant_capabilities.ts
│   │   │   │   ├── zh-hant_chat.ts
│   │   │   │   ├── zh-hant_chrome.ts
│   │   │   │   ├── zh-hant_command_center.ts
│   │   │   │   ├── zh-hant_common.ts
│   │   │   │   ├── zh-hant_connectors.ts
│   │   │   │   ├── zh-hant_diagnostics.ts
│   │   │   │   ├── zh-hant_settings.ts
│   │   │   │   └── zh.ts
│   │   │   ├── lib/   # 389 files, 6 dirs
│   │   │   │   ├── chat-messages/   # 15 files
│   │   │   │   │   ├── attachment-turn.ts
│   │   │   │   │   ├── competing-contracts.test.ts
│   │   │   │   │   ├── coverage.ts
│   │   │   │   │   ├── d1-consumers.test.ts
│   │   │   │   │   ├── hydration.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── parts.capture.test.ts
│   │   │   │   │   ├── parts.test.ts
│   │   │   │   │   ├── parts.ts
│   │   │   │   │   ├── reasoning-details.test.ts
│   │   │   │   │   ├── reconciliation.test.ts
│   │   │   │   │   ├── reconciliation.ts
│   │   │   │   │   ├── tool-parts.ts
│   │   │   │   │   ├── tool-result-preservation.test.ts
│   │   │   │   │   └── types.ts
│   │   │   │   ├── keybinds/   # 10 files
│   │   │   │   │   ├── actions.test.ts
│   │   │   │   │   ├── actions.ts
│   │   │   │   │   ├── approval-keys.ts
│   │   │   │   │   ├── chords.ts
│   │   │   │   │   ├── combo.test.ts
│   │   │   │   │   ├── combo.ts
│   │   │   │   │   ├── composer-focus-keys.test.ts
│   │   │   │   │   ├── composer-focus-keys.ts
│   │   │   │   │   ├── contributed-actions.test.ts
│   │   │   │   │   └── use-keybind-hint.ts
│   │   │   │   ├── preview-act/   # 9 files
│   │   │   │   │   ├── act-in-page.test.ts
│   │   │   │   │   ├── act-in-page.ts
│   │   │   │   │   ├── identity.ts
│   │   │   │   │   ├── naming.test.ts
│   │   │   │   │   ├── naming.ts
│   │   │   │   │   ├── types.ts
│   │   │   │   │   ├── visibility.ts
│   │   │   │   │   ├── watch-in-page.test.ts
│   │   │   │   │   └── watch-in-page.ts
│   │   │   │   ├── preview-annotate/   # 14 files
│   │   │   │   │   ├── flush.ts
│   │   │   │   │   ├── group.test.ts
│   │   │   │   │   ├── group.ts
│   │   │   │   │   ├── handoff.test.ts
│   │   │   │   │   ├── handoff.ts
│   │   │   │   │   ├── identity.ts
│   │   │   │   │   ├── in-page.test.ts
│   │   │   │   │   ├── in-page.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── pack.test.ts
│   │   │   │   │   ├── pack.ts
│   │   │   │   │   ├── stack.test.ts
│   │   │   │   │   ├── stack.ts
│   │   │   │   │   └── tokens.ts
│   │   │   │   ├── tips/   # 6 files
│   │   │   │   │   ├── anchor.ts
│   │   │   │   │   ├── catalog.ts
│   │   │   │   │   ├── local-cta.test.ts
│   │   │   │   │   ├── local-cta.ts
│   │   │   │   │   ├── rotation.test.ts
│   │   │   │   │   └── rotation.ts
│   │   │   │   ├── tour/   # 7 files
│   │   │   │   │   ├── app-tour.css
│   │   │   │   │   ├── collect-targets.ts
│   │   │   │   │   ├── engine.test.ts
│   │   │   │   │   ├── engine.ts
│   │   │   │   │   ├── index.ts
│   │   │   │   │   ├── run-tour.ts
│   │   │   │   │   └── spotlight-blur.ts
│   │   │   │   ├── ansi.test.ts
│   │   │   │   ├── ansi.ts
│   │   │   │   ├── artifact-detect.test.ts
│   │   │   │   ├── artifact-detect.ts
│   │   │   │   ├── async-report.test.ts
│   │   │   │   ├── attachment-upload-policy.ts
│   │   │   │   ├── audio-context.ts
│   │   │   │   ├── brand-icon.test.ts
│   │   │   │   ├── brand-icon.ts
│   │   │   │   ├── budgeted-loop.test.ts
│   │   │   │   ├── budgeted-loop.ts
│   │   │   │   ├── chat-empty.ts
│   │   │   │   ├── chat-messages.codex-commentary-reprojection.test.ts
│   │   │   │   ├── chat-messages.codex-json-sidecar.test.ts
│   │   │   │   ├── chat-messages.codex-sidecar-hydration.test.ts
│   │   │   │   ├── chat-messages.interim-preservation.test.ts
│   │   │   │   ├── chat-messages.test.ts
│   │   │   │   ├── chat-runtime.test.ts
│   │   │   │   ├── chat-runtime.ts
│   │   │   │   ├── clipboard.ts
│   │   │   │   ├── cloud-agent-session.ts
│   │   │   │   ├── code-skew-error.test.ts
│   │   │   │   ├── code-skew-error.ts
│   │   │   │   ├── commit-changelog-localization.test.ts
│   │   │   │   ├── commit-changelog.test.ts
│   │   │   │   ├── commit-changelog.ts
│   │   │   │   ├── completion-poll.test.ts
│   │   │   │   ├── completion-poll.ts
│   │   │   │   ├── completion-sound.ts
│   │   │   │   ├── composer-input-sanitize.test.ts
│   │   │   │   ├── composer-input-sanitize.ts
│   │   │   │   ├── connection-display.test.ts
│   │   │   │   ├── connection-display.ts
│   │   │   │   ├── connection-scoped.test.ts
│   │   │   │   ├── connection-scoped.ts
│   │   │   │   ├── connector-tools.ts
│   │   │   │   ├── deeplink-routes.test.ts
│   │   │   │   ├── deeplink-routes.ts
│   │   │   │   ├── desktop-fs.test.ts
│   │   │   │   ├── desktop-fs.ts
│   │   │   │   ├── desktop-git.test.ts
│   │   │   │   ├── desktop-git.ts
│   │   │   │   ├── desktop-remote-auth.test.ts
│   │   │   │   ├── desktop-remote-auth.ts
│   │   │   │   ├── desktop-slash-commands.test.ts
│   │   │   │   ├── desktop-slash-commands.ts
│   │   │   │   ├── desktop-slash-registry.json
│   │   │   │   ├── desktop-toolsets.ts
│   │   │   │   ├── display-path.test.ts
│   │   │   │   ├── display-path.ts
│   │   │   │   ├── distribution-label.ts
│   │   │   │   ├── docs.ts
│   │   │   │   ├── download-text.ts
│   │   │   │   ├── draft-title.ts
│   │   │   │   ├── drag-ghost.ts
│   │   │   │   ├── embedded-images.test.ts
│   │   │   │   ├── embedded-images.ts
│   │   │   │   ├── entitlement.test.ts
│   │   │   │   ├── entitlement.ts
│   │   │   │   ├── error-surface-copy.test.ts
│   │   │   │   ├── error-surface-copy.ts
│   │   │   │   ├── error-surface.test.ts
│   │   │   │   ├── error-surface.ts
│   │   │   │   ├── escape-layers.test.ts
│   │   │   │   ├── escape-layers.ts
│   │   │   │   ├── excluded-paths.ts
│   │   │   │   ├── external-link.test.tsx
│   │   │   │   ├── external-link.tsx
│   │   │   │   ├── file-preview-math.render.test.tsx
│   │   │   │   ├── find-in-page-scope.test.ts
│   │   │   │   ├── find-in-page-scope.ts
│   │   │   │   ├── find-in-page.ts
│   │   │   │   ├── gateway-events.test.ts
│   │   │   │   ├── gateway-events.ts
│   │   │   │   ├── gateway-liveness-policy.test.ts
│   │   │   │   ├── gateway-liveness-policy.ts
│   │   │   │   ├── gateway-rpc.test.ts
│   │   │   │   ├── gateway-rpc.ts
│   │   │   │   ├── gateway-ws-url.test.ts
│   │   │   │   ├── gateway-ws-url.ts
│   │   │   │   ├── generated-images.test.ts
│   │   │   │   ├── generated-images.ts
│   │   │   │   ├── guarded-model-switch.test.tsx
│   │   │   │   ├── guarded-model-switch.ts
│   │   │   │   ├── guest-pointer-guard.ts
│   │   │   │   ├── haptics.ts
│   │   │   │   ├── icons.ts
│   │   │   │   ├── identity-trace.ts
│   │   │   │   ├── image-resize.test.ts
│   │   │   │   ├── image-resize.ts
│   │   │   │   ├── ime.test.ts
│   │   │   │   ├── ime.ts
│   │   │   │   ├── incremental-external-store-runtime.test.ts
│   │   │   │   ├── incremental-external-store-runtime.ts
│   │   │   │   ├── incremental-runtime-adapter-notify.test.ts
│   │   │   │   ├── inflight-turn-journal.test.ts
│   │   │   │   ├── inflight-turn-journal.ts
│   │   │   │   ├── input-modality.test.ts
│   │   │   │   ├── input-modality.ts
│   │   │   │   ├── intake.test.ts
│   │   │   │   ├── intake.ts
│   │   │   │   ├── json-format.test.ts
│   │   │   │   ├── json-format.ts
│   │   │   │   ├── json-rpc-gateway-heartbeat.test.ts
│   │   │   │   ├── json-rpc-gateway-recovery.test.ts
│   │   │   │   ├── json-rpc-gateway-url-guard.test.ts
│   │   │   │   ├── katex-memo.ts
│   │   │   │   ├── keyed-timeouts.ts
│   │   │   │   ├── layout-persistence.test.ts
│   │   │   │   ├── layout-persistence.ts
│   │   │   │   ├── legacy-session-owner-backfill.test.ts
│   │   │   │   ├── legacy-session-owner-backfill.ts
│   │   │   │   ├── listing-embed.test.ts
│   │   │   │   ├── listing-embed.ts
│   │   │   │   ├── loadout.ts
│   │   │   │   ├── local-preview.local-target.test.ts
│   │   │   │   ├── local-preview.test.ts
│   │   │   │   ├── local-preview.ts
│   │   │   │   ├── log-search.test.ts
│   │   │   │   ├── log-search.ts
│   │   │   │   ├── lru-cache.test.ts
│   │   │   │   ├── lru-cache.ts
│   │   │   │   ├── markdown-blocks.test.ts
│   │   │   │   ├── markdown-blocks.ts
│   │   │   │   ├── markdown-code.test.ts
│   │   │   │   ├── markdown-code.ts
│   │   │   │   ├── markdown-html-depth.test.ts
│   │   │   │   ├── markdown-html-depth.ts
│   │   │   │   ├── markdown-preprocess.autolink.test.ts
│   │   │   │   ├── markdown-preprocess.citation.test.ts
│   │   │   │   ├── markdown-preprocess.directives.test.ts
│   │   │   │   ├── markdown-preprocess.fences.test.ts
│   │   │   │   ├── markdown-preprocess.file-preview.test.ts
│   │   │   │   ├── markdown-preprocess.reasoning.test.ts
│   │   │   │   ├── markdown-preprocess.ts
│   │   │   │   ├── markdown-table-widths.ts
│   │   │   │   ├── markdown-whitespace.test.ts
│   │   │   │   ├── mcp-brands.tsx
│   │   │   │   ├── mcp-cost.test.ts
│   │   │   │   ├── mcp-cost.ts
│   │   │   │   ├── mcp-dashboard-oauth.test.ts
│   │   │   │   ├── mcp-dashboard-oauth.ts
│   │   │   │   ├── mcp-deeplink.test.ts
│   │   │   │   ├── mcp-deeplink.ts
│   │   │   │   ├── mcp-enabled-cases.json
│   │   │   │   ├── mcp-import.test.ts
│   │   │   │   ├── mcp-import.ts
│   │   │   │   ├── mcp-probe-cache.test.ts
│   │   │   │   ├── mcp-probe-cache.ts
│   │   │   │   ├── mcp-servers.test.ts
│   │   │   │   ├── mcp-servers.ts
│   │   │   │   ├── mcp-tool-filter.test.ts
│   │   │   │   ├── mcp-tool-filter.ts
│   │   │   │   ├── media-dimensions.test.ts
│   │   │   │   ├── media-file-download.test.ts
│   │   │   │   ├── media.remote.test.ts
│   │   │   │   ├── media.ts
│   │   │   │   ├── mic-meter-context.ts
│   │   │   │   ├── middle-click.test.tsx
│   │   │   │   ├── middle-click.ts
│   │   │   │   ├── minerva-open-target.test.ts
│   │   │   │   ├── minerva-open-target.ts
│   │   │   │   ├── model-options.test.ts
│   │   │   │   ├── model-options.ts
│   │   │   │   ├── model-picker-owner.test.ts
│   │   │   │   ├── model-picker-owner.ts
│   │   │   │   ├── model-status-label.test.ts
│   │   │   │   ├── model-status-label.ts
│   │   │   │   ├── mutable-ref.ts
│   │   │   │   ├── onboarding-enabled.ts
│   │   │   │   ├── onboarding-recommendations.ts
│   │   │   │   ├── oneshot.ts
│   │   │   │   ├── path-compare.test.ts
│   │   │   │   ├── path-compare.ts
│   │   │   │   ├── persisted.test.ts
│   │   │   │   ├── persisted.ts
│   │   │   │   ├── personalities.ts
│   │   │   │   ├── platform-status.ts
│   │   │   │   ├── platform.ts
│   │   │   │   ├── plugin-catalog.ts
│   │   │   │   ├── plugin-source-urls.test.ts
│   │   │   │   ├── plugin-source-urls.ts
│   │   │   │   ├── pointer-drag.ts
│   │   │   │   ├── pool.test.ts
│   │   │   │   ├── pool.ts
│   │   │   │   ├── prd.test.ts
│   │   │   │   ├── prd.ts
│   │   │   │   ├── preview-external.ts
│   │   │   │   ├── preview-markdown-links.test.ts
│   │   │   │   ├── preview-markdown-links.ts
│   │   │   │   ├── preview-reach.test.ts
│   │   │   │   ├── preview-reach.ts
│   │   │   │   ├── preview-targets.test.ts
│   │   │   │   ├── preview-targets.ts
│   │   │   │   ├── profile-color.ts
│   │   │   │   ├── profile-order.ts
│   │   │   │   ├── profile-short-label.ts
│   │   │   │   ├── project-idea-templates.ts
│   │   │   │   ├── provider-setup-errors.test.ts
│   │   │   │   ├── provider-setup-errors.ts
│   │   │   │   ├── query-client.test.ts
│   │   │   │   ├── query-client.ts
│   │   │   │   ├── quick-entry-submission.test.ts
│   │   │   │   ├── quick-entry-submission.ts
│   │   │   │   ├── raf-coalesce.ts
│   │   │   │   ├── reasoning-blocks.test.ts
│   │   │   │   ├── reasoning-blocks.ts
│   │   │   │   ├── reasoning-effort.test.ts
│   │   │   │   ├── reasoning-effort.ts
│   │   │   │   ├── reasoning-slash.test.ts
│   │   │   │   ├── reasoning-slash.ts
│   │   │   │   ├── reasoning-step.test.ts
│   │   │   │   ├── reasoning-step.ts
│   │   │   │   ├── remark-soft-breaks.test.ts
│   │   │   │   ├── remark-soft-breaks.ts
│   │   │   │   ├── remote-url.test.ts
│   │   │   │   ├── remote-url.ts
│   │   │   │   ├── render-weight.test.ts
│   │   │   │   ├── render-weight.ts
│   │   │   │   ├── renderer-loop-pause.test.ts
│   │   │   │   ├── renderer-loop-pause.ts
│   │   │   │   ├── reorder.ts
│   │   │   │   ├── runtime-readiness.test.ts
│   │   │   │   ├── runtime-readiness.ts
│   │   │   │   ├── sanitize.test.ts
│   │   │   │   ├── sanitize.ts
│   │   │   │   ├── selectable-card.ts
│   │   │   │   ├── selection-copy-colors.test.ts
│   │   │   │   ├── selection-copy-colors.ts
│   │   │   │   ├── session-branch-tree.test.ts
│   │   │   │   ├── session-branch-tree.ts
│   │   │   │   ├── session-date-groups.test.ts
│   │   │   │   ├── session-date-groups.ts
│   │   │   │   ├── session-export.ts
│   │   │   │   ├── session-ids.test.ts
│   │   │   │   ├── session-ids.ts
│   │   │   │   ├── session-link-title.test.ts
│   │   │   │   ├── session-link-title.ts
│   │   │   │   ├── session-owner-stamp.ts
│   │   │   │   ├── session-project-label.ts
│   │   │   │   ├── session-refs.test.ts
│   │   │   │   ├── session-refs.ts
│   │   │   │   ├── session-row-slots.ts
│   │   │   │   ├── session-search.test.ts
│   │   │   │   ├── session-search.ts
│   │   │   │   ├── session-signatures.test.ts
│   │   │   │   ├── session-signatures.ts
│   │   │   │   ├── session-source.test.ts
│   │   │   │   ├── session-source.ts
│   │   │   │   ├── session-timer-since.test.ts
│   │   │   │   ├── session-timer-since.ts
│   │   │   │   ├── shared-gateway-restart.test.ts
│   │   │   │   ├── shared-gateway-restart.ts
│   │   │   │   ├── sibling-ws-url.test.ts
│   │   │   │   ├── sibling-ws-url.ts
│   │   │   │   ├── slash-completion-cache.ts
│   │   │   │   ├── speech-text.identifier-corpus.test.ts
│   │   │   │   ├── speech-text.test.ts
│   │   │   │   ├── speech-text.ts
│   │   │   │   ├── spoken-reply.test.ts
│   │   │   │   ├── spoken-reply.ts
│   │   │   │   ├── stable-array.ts
│   │   │   │   ├── stale-transcript-guard.test.ts
│   │   │   │   ├── stale-transcript-guard.ts
│   │   │   │   ├── statusbar.test.ts
│   │   │   │   ├── statusbar.tsx
│   │   │   │   ├── steered-turn-hydration-order.test.ts
│   │   │   │   ├── storage.test.ts
│   │   │   │   ├── storage.ts
│   │   │   │   ├── stt-lease.test.ts
│   │   │   │   ├── stt-lease.ts
│   │   │   │   ├── summarize-command.test.ts
│   │   │   │   ├── summarize-command.ts
│   │   │   │   ├── svg-image-inline-cap.test.ts
│   │   │   │   ├── svg-image.test.ts
│   │   │   │   ├── svg-image.ts
│   │   │   │   ├── text.ts
│   │   │   │   ├── thinking-sound.test.ts
│   │   │   │   ├── thinking-sound.ts
│   │   │   │   ├── time.test.ts
│   │   │   │   ├── time.ts
│   │   │   │   ├── todos.test.ts
│   │   │   │   ├── todos.ts
│   │   │   │   ├── tool-render-class.ts
│   │   │   │   ├── tool-result-metadata.ts
│   │   │   │   ├── tool-result-summary.test.ts
│   │   │   │   ├── tool-result-summary.ts
│   │   │   │   ├── tool-run-continuity.test.ts
│   │   │   │   ├── trackpad-gestures.ts
│   │   │   │   ├── transcript-directives.test.ts
│   │   │   │   ├── transcript-directives.ts
│   │   │   │   ├── transcript-occurrences.test.ts
│   │   │   │   ├── tts-lease.test.ts
│   │   │   │   ├── tts-lease.ts
│   │   │   │   ├── update-copy.test.ts
│   │   │   │   ├── update-copy.ts
│   │   │   │   ├── use-enter-animation.test.tsx
│   │   │   │   ├── use-enter-animation.ts
│   │   │   │   ├── use-session-slice.ts
│   │   │   │   ├── use-stores-selector.test.tsx
│   │   │   │   ├── utils.ts
│   │   │   │   ├── version-label.test.ts
│   │   │   │   ├── version-label.ts
│   │   │   │   ├── version-status.test.ts
│   │   │   │   ├── version-status.ts
│   │   │   │   ├── voice-barge-in.test.ts
│   │   │   │   ├── voice-barge-in.ts
│   │   │   │   ├── voice-client-direct.test.ts
│   │   │   │   ├── voice-client-direct.ts
│   │   │   │   ├── voice-live.routing.test.ts
│   │   │   │   ├── voice-live.ts
│   │   │   │   ├── voice-playback.routing.test.ts
│   │   │   │   ├── voice-playback.same-turn.test.ts
│   │   │   │   ├── voice-playback.test.ts
│   │   │   │   ├── voice-playback.ts
│   │   │   │   ├── voice-stop-word.test.ts
│   │   │   │   ├── voice-stop-word.ts
│   │   │   │   ├── voice-tts-echo.test.ts
│   │   │   │   ├── voice-tts-echo.ts
│   │   │   │   ├── wake-client-capture.test.ts
│   │   │   │   ├── wake-client-capture.ts
│   │   │   │   ├── wake-indicator.test.ts
│   │   │   │   ├── wake-indicator.ts
│   │   │   │   ├── wake-sound.test.ts
│   │   │   │   ├── wake-sound.ts
│   │   │   │   ├── with-timeout.test.ts
│   │   │   │   ├── with-timeout.ts
│   │   │   │   └── yolo-session.ts
│   │   │   ├── plugins/   # 231 files, 9 dirs
│   │   │   │   ├── hello-runtime/   # 1 files
│   │   │   │   │   └── plugin.runtime.js
│   │   │   │   ├── kanban/   # 22 files
│   │   │   │   │   ├── api.connection-scope.test.ts
│   │   │   │   │   ├── api.default-notify.test.ts
│   │   │   │   │   ├── api.events-cursor.test.ts
│   │   │   │   │   ├── api.ts
│   │   │   │   │   ├── board-switcher-placement.test.tsx
│   │   │   │   │   ├── board-switcher.test.tsx
│   │   │   │   │   ├── board-switcher.tsx
│   │   │   │   │   ├── board.tsx
│   │   │   │   │   ├── completion-notify.test.ts
│   │   │   │   │   ├── completion-notify.ts
│   │   │   │   │   ├── drawer.test.tsx
│   │   │   │   │   ├── drawer.tsx
│   │   │   │   │   ├── i18n.ts
│   │   │   │   │   ├── kanban.css
│   │   │   │   │   ├── model-override.test.tsx
│   │   │   │   │   ├── model-override.tsx
│   │   │   │   │   ├── orchestration.tsx
│   │   │   │   │   ├── plugin.tsx
│   │   │   │   │   ├── run-clock.test.tsx
│   │   │   │   │   ├── transfer.ts
│   │   │   │   │   ├── types.ts
│   │   │   │   │   └── ui.tsx
│   │   │   │   ├── minerva-bots/   # 170 files
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── avatar-image.test.ts
│   │   │   │   │   ├── avatar-image.ts
│   │   │   │   │   ├── avatar-picker.tsx
│   │   │   │   │   ├── avatar.face-clock.test.ts
│   │   │   │   │   ├── avatar.test.tsx
│   │   │   │   │   ├── avatar.tsx
│   │   │   │   │   ├── bot-delete.test.ts
│   │   │   │   │   ├── bot-open-focus-identity.test.ts
│   │   │   │   │   ├── bot-row-opens-canonical-chat.test.ts
│   │   │   │   │   ├── bot-row.test.tsx
│   │   │   │   │   ├── bot-row.tsx
│   │   │   │   │   ├── bot-state.focused-owner.test.ts
│   │   │   │   │   ├── bot-state.ts
│   │   │   │   │   ├── canonical-chat-adopt-on-conflict.test.ts
│   │   │   │   │   ├── canonical-chat-creation.test.ts
│   │   │   │   │   ├── canonical-chat-expect-history.test.ts
│   │   │   │   │   ├── canonical-chat-open-failure-toast.test.ts
│   │   │   │   │   ├── canonical-chat-registry.test.ts
│   │   │   │   │   ├── canonical-chat-stale-tiles.test.ts
│   │   │   │   │   ├── canonical-chat.ts
│   │   │   │   │   ├── chat-empty.tsx
│   │   │   │   │   ├── cold-bot-switch-pending.test.ts
│   │   │   │   │   ├── cold-bot-switch-row.test.tsx
│   │   │   │   │   ├── create-agent-lazy-profile.test.tsx
│   │   │   │   │   ├── create-dialog.single-flight.test.ts
│   │   │   │   │   ├── create-dialog.tsx
│   │   │   │   │   ├── cron-create-dialog.test.tsx
│   │   │   │   │   ├── cron-detail.test.tsx
│   │   │   │   │   ├── cron-jobs-view.test.ts
│   │   │   │   │   ├── cron-load.test.ts
│   │   │   │   │   ├── cron-owner.test.tsx
│   │   │   │   │   ├── cron-pane.test.tsx
│   │   │   │   │   ├── cron-prompt.test.ts
│   │   │   │   │   ├── cron-rpc-error.test.ts
│   │   │   │   │   ├── cron-selected-bot.test.ts
│   │   │   │   │   ├── cron.tsx
│   │   │   │   │   ├── cross-connection-bots.test.ts
│   │   │   │   │   ├── data.bot-meta-migration.test.ts
│   │   │   │   │   ├── data.bot-meta.test.ts
│   │   │   │   │   ├── data.cached-roster.test.ts
│   │   │   │   │   ├── data.identity.test.ts
│   │   │   │   │   ├── data.roster.test.tsx
│   │   │   │   │   ├── data.ts
│   │   │   │   │   ├── dialog-parts.tsx
│   │   │   │   │   ├── edit-profile-dialog.tsx
│   │   │   │   │   ├── edit-profile-look.ts
│   │   │   │   │   ├── group-activity.test.ts
│   │   │   │   │   ├── group-activity.ts
│   │   │   │   │   ├── group-attachments.ts
│   │   │   │   │   ├── group-bot-handoff.test.ts
│   │   │   │   │   ├── group-chat-parts.test.tsx
│   │   │   │   │   ├── group-chat-parts.tsx
│   │   │   │   │   ├── group-chat-timeline.test.tsx
│   │   │   │   │   ├── group-chat-view-members.test.ts
│   │   │   │   │   ├── group-chat-view-members.tsx
│   │   │   │   │   ├── group-chat-view.inline-code.test.tsx
│   │   │   │   │   ├── group-chat-view.render.test.tsx
│   │   │   │   │   ├── group-chat-view.test.ts
│   │   │   │   │   ├── group-chat-view.tsx
│   │   │   │   │   ├── group-chat-view.wrap.test.tsx
│   │   │   │   │   ├── group-chat.test.ts
│   │   │   │   │   ├── group-chat.ts
│   │   │   │   │   ├── group-compress.test.tsx
│   │   │   │   │   ├── group-compress.ts
│   │   │   │   │   ├── group-external-writes.test.ts
│   │   │   │   │   ├── group-external-writes.ts
│   │   │   │   │   ├── group-hold-status.test.tsx
│   │   │   │   │   ├── group-hold-status.tsx
│   │   │   │   │   ├── group-membership.test.ts
│   │   │   │   │   ├── group-membership.ts
│   │   │   │   │   ├── group-mention-text.test.tsx
│   │   │   │   │   ├── group-mention-text.tsx
│   │   │   │   │   ├── group-order.test.ts
│   │   │   │   │   ├── group-order.ts
│   │   │   │   │   ├── group-panes.test.ts
│   │   │   │   │   ├── group-panes.ts
│   │   │   │   │   ├── group-pin.test.ts
│   │   │   │   │   ├── group-pin.ts
│   │   │   │   │   ├── group-presence.ts
│   │   │   │   │   ├── group-round-members.ts
│   │   │   │   │   ├── group-round-prompt.ts
│   │   │   │   │   ├── group-rounds.primary-alias.test.ts
│   │   │   │   │   ├── group-rounds.test.ts
│   │   │   │   │   ├── group-rounds.ts
│   │   │   │   │   ├── group-rounds.unaddressed.test.ts
│   │   │   │   │   ├── group-slash.test.ts
│   │   │   │   │   ├── group-slash.ts
│   │   │   │   │   ├── group-test-utils.ts
│   │   │   │   │   ├── group-turns.test.ts
│   │   │   │   │   ├── group-turns.ts
│   │   │   │   │   ├── hidden-bots.test.ts
│   │   │   │   │   ├── hidden-bots.ts
│   │   │   │   │   ├── hide-bot-chats.runtime.test.ts
│   │   │   │   │   ├── hide-bot-chats.test.ts
│   │   │   │   │   ├── hygiene.test.ts
│   │   │   │   │   ├── hygiene.ts
│   │   │   │   │   ├── i18n-test-helper.ts
│   │   │   │   │   ├── i18n.ts
│   │   │   │   │   ├── labels.profile-name.test.ts
│   │   │   │   │   ├── labels.ts
│   │   │   │   │   ├── legacy-sdk-compat.test.ts
│   │   │   │   │   ├── mcp-setup.tsx
│   │   │   │   │   ├── model-picker.test.tsx
│   │   │   │   │   ├── model-picker.tsx
│   │   │   │   │   ├── new-compact-guard.test.ts
│   │   │   │   │   ├── pet.test.tsx
│   │   │   │   │   ├── pet.tsx
│   │   │   │   │   ├── plugin-panes.test.tsx
│   │   │   │   │   ├── plugin.mentions.test.ts
│   │   │   │   │   ├── plugin.tsx
│   │   │   │   │   ├── profile-config-capabilities.test.tsx
│   │   │   │   │   ├── profile-config.test.ts
│   │   │   │   │   ├── profile-config.tsx
│   │   │   │   │   ├── profile-ops.test.ts
│   │   │   │   │   ├── profile-ops.ts
│   │   │   │   │   ├── recent-session.test.ts
│   │   │   │   │   ├── recent-session.ts
│   │   │   │   │   ├── reclaim-refresh-in-place.test.ts
│   │   │   │   │   ├── relay-budget.ts
│   │   │   │   │   ├── relay-deliver-budget.test.ts
│   │   │   │   │   ├── relay.test.ts
│   │   │   │   │   ├── relay.ts
│   │   │   │   │   ├── roster-actions.test.ts
│   │   │   │   │   ├── roster-actions.ts
│   │   │   │   │   ├── roster-pane-content.tsx
│   │   │   │   │   ├── roster-pane-derivation.ts
│   │   │   │   │   ├── roster-pane-dialogs.tsx
│   │   │   │   │   ├── roster-pane-groups.tsx
│   │   │   │   │   ├── roster-pane-lifecycle.test.tsx
│   │   │   │   │   ├── roster-pane-lifecycle.ts
│   │   │   │   │   ├── roster-pane-sections.tsx
│   │   │   │   │   ├── roster-pane-toolbar.tsx
│   │   │   │   │   ├── roster-pane.tsx
│   │   │   │   │   ├── roster-sections.tsx
│   │   │   │   │   ├── routing.test.ts
│   │   │   │   │   ├── routing.ts
│   │   │   │   │   ├── row-helpers.test.ts
│   │   │   │   │   ├── row-helpers.ts
│   │   │   │   │   ├── screen-autoraise.test.ts
│   │   │   │   │   ├── screen-autoraise.ts
│   │   │   │   │   ├── screen-connection.test.ts
│   │   │   │   │   ├── screen-connection.ts
│   │   │   │   │   ├── screen-hero.tsx
│   │   │   │   │   ├── screen-install-retention.test.tsx
│   │   │   │   │   ├── screen-install.tsx
│   │   │   │   │   ├── screen-isolation.test.tsx
│   │   │   │   │   ├── screen-managed-copy.test.tsx
│   │   │   │   │   ├── screen-open.tsx
│   │   │   │   │   ├── screen-pane-clipboard.test.tsx
│   │   │   │   │   ├── screen-pane-lifecycle.test.tsx
│   │   │   │   │   ├── screen-pane-status-events.test.tsx
│   │   │   │   │   ├── screen-pane.tsx
│   │   │   │   │   ├── screen-portal-status-request.test.tsx
│   │   │   │   │   ├── screen-portal.tsx
│   │   │   │   │   ├── screen-state.test.ts
│   │   │   │   │   ├── screen-state.ts
│   │   │   │   │   ├── screen-viewer-identity.test.tsx
│   │   │   │   │   ├── session-sweep.ts
│   │   │   │   │   ├── shared.ts
│   │   │   │   │   ├── skills-hub-picker.test.tsx
│   │   │   │   │   ├── skills-hub.tsx
│   │   │   │   │   ├── soul.test.ts
│   │   │   │   │   ├── soul.ts
│   │   │   │   │   ├── types.ts
│   │   │   │   │   ├── user-sections-ui.test.tsx
│   │   │   │   │   ├── user-sections-ui.tsx
│   │   │   │   │   ├── user-sections.groups.test.ts
│   │   │   │   │   ├── user-sections.test.ts
│   │   │   │   │   └── user-sections.ts
│   │   │   │   ├── minerva-feeds/   # 6 files
│   │   │   │   │   ├── feeds-pane.test.tsx
│   │   │   │   │   ├── feeds-pane.tsx
│   │   │   │   │   ├── i18n.ts
│   │   │   │   │   ├── plugin-panes.test.tsx
│   │   │   │   │   ├── plugin.tsx
│   │   │   │   │   └── shared.ts
│   │   │   │   ├── minerva-goals/   # 6 files
│   │   │   │   │   ├── goals-pane.test.tsx
│   │   │   │   │   ├── goals-pane.tsx
│   │   │   │   │   ├── i18n.ts
│   │   │   │   │   ├── plugin-panes.test.tsx
│   │   │   │   │   ├── plugin.tsx
│   │   │   │   │   └── shared.ts
│   │   │   │   ├── minerva-ideas/   # 11 files
│   │   │   │   │   ├── data.test.ts
│   │   │   │   │   ├── data.ts
│   │   │   │   │   ├── i18n-content.test.ts
│   │   │   │   │   ├── i18n.ts
│   │   │   │   │   ├── ideas-pane.test.tsx
│   │   │   │   │   ├── ideas-pane.tsx
│   │   │   │   │   ├── launcher.test.ts
│   │   │   │   │   ├── launcher.ts
│   │   │   │   │   ├── plugin-panes.test.tsx
│   │   │   │   │   ├── plugin.tsx
│   │   │   │   │   └── shared.ts
│   │   │   │   ├── minerva-leads/   # 6 files
│   │   │   │   │   ├── i18n.ts
│   │   │   │   │   ├── leads-pane.test.tsx
│   │   │   │   │   ├── leads-pane.tsx
│   │   │   │   │   ├── plugin-panes.test.tsx
│   │   │   │   │   ├── plugin.tsx
│   │   │   │   │   └── shared.ts
│   │   │   │   ├── minerva-prds/   # 6 files
│   │   │   │   │   ├── i18n.ts
│   │   │   │   │   ├── plugin-panes.test.tsx
│   │   │   │   │   ├── plugin.tsx
│   │   │   │   │   ├── prds-pane.test.tsx
│   │   │   │   │   ├── prds-pane.tsx
│   │   │   │   │   └── shared.ts
│   │   │   │   ├── radio/   # 2 files
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── plugin.js
│   │   │   │   └── README.md
│   │   │   ├── sdk/   # 15 files
│   │   │   │   ├── bridge.test.ts
│   │   │   │   ├── bridge.ts
│   │   │   │   ├── composer.ts
│   │   │   │   ├── host-state.test.ts
│   │   │   │   ├── i18n.ts
│   │   │   │   ├── index.test.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── open-session-refresh-in-place.test.ts
│   │   │   │   ├── plugin-open-session-plan.test.ts
│   │   │   │   ├── plugin-open-session-plan.ts
│   │   │   │   ├── profile-routing.test.ts
│   │   │   │   ├── runtime.ts
│   │   │   │   ├── sessions.ts
│   │   │   │   ├── settings.test.ts
│   │   │   │   └── settings.ts
│   │   │   ├── store/   # 351 files, 1 dirs
│   │   │   │   ├── suggestion-providers/   # 10 files
│   │   │   │   │   ├── cron.test.ts
│   │   │   │   │   ├── cron.ts
│   │   │   │   │   ├── github.test.ts
│   │   │   │   │   ├── github.ts
│   │   │   │   │   ├── mcp.test.ts
│   │   │   │   │   ├── mcp.ts
│   │   │   │   │   ├── repair.test.ts
│   │   │   │   │   ├── repair.ts
│   │   │   │   │   ├── skill.test.ts
│   │   │   │   │   └── skill.ts
│   │   │   │   ├── active-work.test.ts
│   │   │   │   ├── active-work.ts
│   │   │   │   ├── activity.ts
│   │   │   │   ├── agent-notices.test.ts
│   │   │   │   ├── agent-notices.ts
│   │   │   │   ├── agent-plugins.test.ts
│   │   │   │   ├── agent-plugins.ts
│   │   │   │   ├── ambient.ts
│   │   │   │   ├── approval-mode.test.ts
│   │   │   │   ├── approval-mode.ts
│   │   │   │   ├── artifacts.test.ts
│   │   │   │   ├── artifacts.ts
│   │   │   │   ├── backdrop.ts
│   │   │   │   ├── background-delegation.test.ts
│   │   │   │   ├── background-delegation.ts
│   │   │   │   ├── billing-block.test.ts
│   │   │   │   ├── billing-block.ts
│   │   │   │   ├── boot.ts
│   │   │   │   ├── bot-chat-scope.test.ts
│   │   │   │   ├── chat-text-scale.test.ts
│   │   │   │   ├── chat-text-scale.ts
│   │   │   │   ├── clarify.test.ts
│   │   │   │   ├── clarify.ts
│   │   │   │   ├── coding-status.test.ts
│   │   │   │   ├── coding-status.ts
│   │   │   │   ├── command-palette.ts
│   │   │   │   ├── compaction.test.ts
│   │   │   │   ├── compaction.ts
│   │   │   │   ├── completion-sound.ts
│   │   │   │   ├── composer-actions.ts
│   │   │   │   ├── composer-input-history.test.ts
│   │   │   │   ├── composer-input-history.ts
│   │   │   │   ├── composer-popout-preference.test.ts
│   │   │   │   ├── composer-popout.test.ts
│   │   │   │   ├── composer-popout.ts
│   │   │   │   ├── composer-queue.test.ts
│   │   │   │   ├── composer-queue.ts
│   │   │   │   ├── composer-status-drawer.test.ts
│   │   │   │   ├── composer-status-drawer.ts
│   │   │   │   ├── composer-status.test.ts
│   │   │   │   ├── composer-status.ts
│   │   │   │   ├── composer-suggestions.test.ts
│   │   │   │   ├── composer-suggestions.ts
│   │   │   │   ├── composer.test.ts
│   │   │   │   ├── composer.ts
│   │   │   │   ├── confirm.ts
│   │   │   │   ├── connection-registry-state.ts
│   │   │   │   ├── connection-request.test.ts
│   │   │   │   ├── connection-request.ts
│   │   │   │   ├── connections.test.ts
│   │   │   │   ├── connections.ts
│   │   │   │   ├── connector-catalog.ts
│   │   │   │   ├── cron.test.ts
│   │   │   │   ├── cron.ts
│   │   │   │   ├── custom-models.test.ts
│   │   │   │   ├── custom-models.ts
│   │   │   │   ├── data-url-read-max.test.ts
│   │   │   │   ├── data-url-read-max.ts
│   │   │   │   ├── dead-session-prune.test.ts
│   │   │   │   ├── dead-session-prune.ts
│   │   │   │   ├── default-profile-startup.test.ts
│   │   │   │   ├── default-profile.test.ts
│   │   │   │   ├── default-profile.ts
│   │   │   │   ├── desktop-metrics.test.ts
│   │   │   │   ├── desktop-metrics.ts
│   │   │   │   ├── disable-f12.ts
│   │   │   │   ├── display-timestamps.ts
│   │   │   │   ├── display-toggles.test.ts
│   │   │   │   ├── display-toggles.ts
│   │   │   │   ├── embed-consent.ts
│   │   │   │   ├── external-links.test.ts
│   │   │   │   ├── external-links.ts
│   │   │   │   ├── favorite-models.test.ts
│   │   │   │   ├── favorite-models.ts
│   │   │   │   ├── file-actions.test.ts
│   │   │   │   ├── file-actions.ts
│   │   │   │   ├── find-in-page.ts
│   │   │   │   ├── fleet-roster.test.ts
│   │   │   │   ├── fleet-roster.ts
│   │   │   │   ├── free-tier-setup-failure.test.ts
│   │   │   │   ├── free-tier-sign-in.test.ts
│   │   │   │   ├── free-tier-sign-in.ts
│   │   │   │   ├── free-tier.ts
│   │   │   │   ├── gateway-activation-prune-lease.test.ts
│   │   │   │   ├── gateway-agent-scope.test.ts
│   │   │   │   ├── gateway-background-reconnect.test.ts
│   │   │   │   ├── gateway-connection-lifecycle.test.ts
│   │   │   │   ├── gateway-connection-scope.test.ts
│   │   │   │   ├── gateway-foreground-retention.test.ts
│   │   │   │   ├── gateway-profile-only-owner.integration.test.ts
│   │   │   │   ├── gateway-profile-request.test.ts
│   │   │   │   ├── gateway-reconnect.test.ts
│   │   │   │   ├── gateway-reconnect.ts
│   │   │   │   ├── gateway-relay-retention.test.ts
│   │   │   │   ├── gateway-secondary-open-check.test.ts
│   │   │   │   ├── gateway-shared-remote.test.ts
│   │   │   │   ├── gateway-spawn-priority.test.ts
│   │   │   │   ├── gateway-switch.test.ts
│   │   │   │   ├── gateway-switch.ts
│   │   │   │   ├── gateway.test.ts
│   │   │   │   ├── gateway.ts
│   │   │   │   ├── goals.test.ts
│   │   │   │   ├── goals.ts
│   │   │   │   ├── haptics.ts
│   │   │   │   ├── hub-actions.blocked.test.ts
│   │   │   │   ├── hub-actions.test.ts
│   │   │   │   ├── hub-actions.ts
│   │   │   │   ├── hud.test.ts
│   │   │   │   ├── hud.ts
│   │   │   │   ├── interface-mode.test.ts
│   │   │   │   ├── interface-mode.ts
│   │   │   │   ├── intro-splash.ts
│   │   │   │   ├── kanban-connection-scope.test.ts
│   │   │   │   ├── keep-awake.test.ts
│   │   │   │   ├── keep-awake.ts
│   │   │   │   ├── keybinds.test.ts
│   │   │   │   ├── keybinds.ts
│   │   │   │   ├── layout-connection-scope.test.ts
│   │   │   │   ├── layout-dismissed-projects.test.ts
│   │   │   │   ├── layout-flipped-sides.test.ts
│   │   │   │   ├── layout-pinned-order.test.ts
│   │   │   │   ├── layout-sidebar-view.test.ts
│   │   │   │   ├── layout.ts
│   │   │   │   ├── live-sync.ts
│   │   │   │   ├── local-models-flag.ts
│   │   │   │   ├── local-models-surfaces.test.tsx
│   │   │   │   ├── local-runtime-jobs.test.ts
│   │   │   │   ├── local-runtime-jobs.ts
│   │   │   │   ├── machine.ts
│   │   │   │   ├── managed-updates.test.ts
│   │   │   │   ├── managed-updates.ts
│   │   │   │   ├── mcp-deeplink-install.ts
│   │   │   │   ├── mcp-health.test.ts
│   │   │   │   ├── mcp-health.ts
│   │   │   │   ├── model-assignment.ts
│   │   │   │   ├── model-presets.test.ts
│   │   │   │   ├── model-presets.ts
│   │   │   │   ├── model-pricing.ts
│   │   │   │   ├── model-visibility.test.ts
│   │   │   │   ├── model-visibility.ts
│   │   │   │   ├── nanostores-batch-guard.test.ts
│   │   │   │   ├── native-notifications.test.ts
│   │   │   │   ├── native-notifications.ts
│   │   │   │   ├── notifications.test.ts
│   │   │   │   ├── notifications.ts
│   │   │   │   ├── notify-baseline.ts
│   │   │   │   ├── onboarding-answers.ts
│   │   │   │   ├── onboarding-capabilities.ts
│   │   │   │   ├── onboarding-gate.ts
│   │   │   │   ├── onboarding-owner.test.ts
│   │   │   │   ├── onboarding-plugin-outcomes.ts
│   │   │   │   ├── onboarding-plugins.ts
│   │   │   │   ├── onboarding-presence.ts
│   │   │   │   ├── onboarding-scope.ts
│   │   │   │   ├── onboarding-script.ts
│   │   │   │   ├── onboarding.test.ts
│   │   │   │   ├── onboarding.ts
│   │   │   │   ├── pane-focus.ts
│   │   │   │   ├── panes.test.ts
│   │   │   │   ├── panes.ts
│   │   │   │   ├── pet-gallery.test.ts
│   │   │   │   ├── pet-gallery.ts
│   │   │   │   ├── pet-generate.ts
│   │   │   │   ├── pet-overlay.ts
│   │   │   │   ├── pet.test.ts
│   │   │   │   ├── pet.ts
│   │   │   │   ├── plugin-catalog-install.test.ts
│   │   │   │   ├── plugin-catalog-install.ts
│   │   │   │   ├── plugin-install-request.ts
│   │   │   │   ├── pool-limits.ts
│   │   │   │   ├── power.ts
│   │   │   │   ├── preview-edit.ts
│   │   │   │   ├── preview-explicit.ts
│   │   │   │   ├── preview-open-browser.test.ts
│   │   │   │   ├── preview-ownership.ts
│   │   │   │   ├── preview-persistence.test.ts
│   │   │   │   ├── preview-status-edge-cases.test.ts
│   │   │   │   ├── preview-status-lifecycle.test.ts
│   │   │   │   ├── preview-status.test.ts
│   │   │   │   ├── preview-status.ts
│   │   │   │   ├── preview-tabs-scope.test.ts
│   │   │   │   ├── preview-toggle-browser.test.ts
│   │   │   │   ├── preview.test.ts
│   │   │   │   ├── preview.ts
│   │   │   │   ├── profile-agent-activation.test.ts
│   │   │   │   ├── profile-cache.test.ts
│   │   │   │   ├── profile-dot-state.test.ts
│   │   │   │   ├── profile-dot-state.ts
│   │   │   │   ├── profile-rail-prefs.ts
│   │   │   │   ├── profile-remote-override.test.ts
│   │   │   │   ├── profile-remote-override.ts
│   │   │   │   ├── profile-select-source.test.ts
│   │   │   │   ├── profile-share.test.ts
│   │   │   │   ├── profile-share.ts
│   │   │   │   ├── profile-switch-failure.test.ts
│   │   │   │   ├── profile.test.ts
│   │   │   │   ├── profile.ts
│   │   │   │   ├── project-scope.ts
│   │   │   │   ├── projects.test.ts
│   │   │   │   ├── projects.ts
│   │   │   │   ├── prompts.test.ts
│   │   │   │   ├── prompts.ts
│   │   │   │   ├── provider-collapse.ts
│   │   │   │   ├── provider-wait.test.ts
│   │   │   │   ├── provider-wait.ts
│   │   │   │   ├── pull-requests.ts
│   │   │   │   ├── quick-entry.test.ts
│   │   │   │   ├── quick-entry.ts
│   │   │   │   ├── reactions-enabled.ts
│   │   │   │   ├── reactions-local.test.ts
│   │   │   │   ├── reactions-local.ts
│   │   │   │   ├── reactions.test.ts
│   │   │   │   ├── reactions.ts
│   │   │   │   ├── read-only-transcript.test.ts
│   │   │   │   ├── read-only-transcript.ts
│   │   │   │   ├── real-profile-consent.ts
│   │   │   │   ├── reasoning-disclosure.ts
│   │   │   │   ├── reasoning-effort-wire-scope.test.ts
│   │   │   │   ├── recovery-requests.ts
│   │   │   │   ├── review.test.ts
│   │   │   │   ├── review.ts
│   │   │   │   ├── right-side-toggle.test.ts
│   │   │   │   ├── route-tiles.ts
│   │   │   │   ├── runtime-gone.test.ts
│   │   │   │   ├── runtime-gone.ts
│   │   │   │   ├── send-diagnostics.test.ts
│   │   │   │   ├── send-diagnostics.ts
│   │   │   │   ├── server-requests.ts
│   │   │   │   ├── session-color.test.ts
│   │   │   │   ├── session-color.ts
│   │   │   │   ├── session-control.test.ts
│   │   │   │   ├── session-control.ts
│   │   │   │   ├── session-dot-state.test.ts
│   │   │   │   ├── session-dot-state.ts
│   │   │   │   ├── session-event-provenance.ts
│   │   │   │   ├── session-focus.ts
│   │   │   │   ├── session-gone-latch.ts
│   │   │   │   ├── session-list-density.test.ts
│   │   │   │   ├── session-list-density.ts
│   │   │   │   ├── session-owner-resolution.test.ts
│   │   │   │   ├── session-owner-resolution.ts
│   │   │   │   ├── session-pane-focus.test.ts
│   │   │   │   ├── session-pin-connection-scope.test.ts
│   │   │   │   ├── session-pin-sync.test.ts
│   │   │   │   ├── session-pin-sync.ts
│   │   │   │   ├── session-removal.test.ts
│   │   │   │   ├── session-removal.ts
│   │   │   │   ├── session-request-router.test.ts
│   │   │   │   ├── session-request-router.ts
│   │   │   │   ├── session-sidebar-focus.test.ts
│   │   │   │   ├── session-states-eviction.test.ts
│   │   │   │   ├── session-states-foreground-scopes.test.ts
│   │   │   │   ├── session-states-profile-rename.test.ts
│   │   │   │   ├── session-states-reconnect.test.ts
│   │   │   │   ├── session-states-runtime-map.test.ts
│   │   │   │   ├── session-states-scopes.test.ts
│   │   │   │   ├── session-states.test.ts
│   │   │   │   ├── session-states.ts
│   │   │   │   ├── session-switcher.test.ts
│   │   │   │   ├── session-switcher.ts
│   │   │   │   ├── session-sync.ts
│   │   │   │   ├── session-tiles-connection-scope.test.ts
│   │   │   │   ├── session-unread-remote.test.ts
│   │   │   │   ├── session-unread-remote.ts
│   │   │   │   ├── session-unread-tile.test.ts
│   │   │   │   ├── session-unread.test.ts
│   │   │   │   ├── session-unread.ts
│   │   │   │   ├── session-watchdog.test.ts
│   │   │   │   ├── session.test.ts
│   │   │   │   ├── session.ts
│   │   │   │   ├── settings-scope.test.ts
│   │   │   │   ├── settings-scope.ts
│   │   │   │   ├── shared-metrics.ts
│   │   │   │   ├── sidebar-archive.test.ts
│   │   │   │   ├── sidebar-archive.ts
│   │   │   │   ├── sidebar-collapse-persistence.test.ts
│   │   │   │   ├── sidebar-nav.test.ts
│   │   │   │   ├── sidebar-nav.ts
│   │   │   │   ├── sidebar-sort.test.ts
│   │   │   │   ├── sidebar-sort.ts
│   │   │   │   ├── skill-deeplink-install.test.ts
│   │   │   │   ├── skill-deeplink-install.ts
│   │   │   │   ├── starmap.ts
│   │   │   │   ├── statusbar-prefs.test.ts
│   │   │   │   ├── statusbar-prefs.ts
│   │   │   │   ├── subagent-snapshot.test.ts
│   │   │   │   ├── subagents.test.ts
│   │   │   │   ├── subagents.ts
│   │   │   │   ├── system-actions.test.ts
│   │   │   │   ├── system-actions.ts
│   │   │   │   ├── tabstrip-prefs.ts
│   │   │   │   ├── terminal-backend-warning.test.ts
│   │   │   │   ├── terminal-backend-warning.ts
│   │   │   │   ├── text-direction.ts
│   │   │   │   ├── thread-scroll-restore.test.ts
│   │   │   │   ├── thread-scroll.test.ts
│   │   │   │   ├── thread-scroll.ts
│   │   │   │   ├── thread-timeline.test.ts
│   │   │   │   ├── thread-timeline.ts
│   │   │   │   ├── tips.test.ts
│   │   │   │   ├── tips.ts
│   │   │   │   ├── titlebar-app-actions.test.ts
│   │   │   │   ├── titlebar-app-actions.ts
│   │   │   │   ├── todos.test.ts
│   │   │   │   ├── todos.ts
│   │   │   │   ├── tool-activity.test.ts
│   │   │   │   ├── tool-activity.ts
│   │   │   │   ├── tool-dismiss.ts
│   │   │   │   ├── tool-drafting.ts
│   │   │   │   ├── tool-view.ts
│   │   │   │   ├── tours.ts
│   │   │   │   ├── transcript-lightbox.ts
│   │   │   │   ├── transcript-sync.ts
│   │   │   │   ├── transcript-tail-cache.test.ts
│   │   │   │   ├── transcript-tail-cache.ts
│   │   │   │   ├── transcript-tail.test.ts
│   │   │   │   ├── transcript-tail.ts
│   │   │   │   ├── translucency.test.ts
│   │   │   │   ├── translucency.ts
│   │   │   │   ├── translucency.win10.test.ts
│   │   │   │   ├── tutorial-lifetime.ts
│   │   │   │   ├── updates-backend-check.test.ts
│   │   │   │   ├── updates.test.ts
│   │   │   │   ├── updates.ts
│   │   │   │   ├── user-bubble-transparency.ts
│   │   │   │   ├── vibe-hearts-enabled.test.ts
│   │   │   │   ├── vibe-hearts-enabled.ts
│   │   │   │   ├── video-playback-speed.ts
│   │   │   │   ├── voice-live.test.ts
│   │   │   │   ├── voice-live.ts
│   │   │   │   ├── voice-playback.ts
│   │   │   │   ├── voice-prefs.test.ts
│   │   │   │   ├── voice-prefs.ts
│   │   │   │   ├── wake-word-client-capture.test.ts
│   │   │   │   ├── wake-word.test.ts
│   │   │   │   ├── wake-word.ts
│   │   │   │   ├── windows.test.ts
│   │   │   │   ├── windows.ts
│   │   │   │   ├── workspace-events.ts
│   │   │   │   ├── zoom.test.ts
│   │   │   │   └── zoom.ts
│   │   │   ├── test/   # 7 files
│   │   │   │   ├── deferred.ts
│   │   │   │   ├── jsdom.ts
│   │   │   │   ├── oauth-provider.ts
│   │   │   │   ├── pool-retirement-renderer.ts
│   │   │   │   ├── react-root.ts
│   │   │   │   ├── session-info.ts
│   │   │   │   └── window-state.ts
│   │   │   ├── themes/   # 26 files
│   │   │   │   ├── accent-override.ts
│   │   │   │   ├── backend-sync.test.ts
│   │   │   │   ├── backend-sync.ts
│   │   │   │   ├── chat-font.ts
│   │   │   │   ├── classic-skin.test.tsx
│   │   │   │   ├── color.ts
│   │   │   │   ├── context.test.tsx
│   │   │   │   ├── context.tsx
│   │   │   │   ├── index.ts
│   │   │   │   ├── install.test.ts
│   │   │   │   ├── install.ts
│   │   │   │   ├── presets.test.ts
│   │   │   │   ├── presets.ts
│   │   │   │   ├── profile-theme.test.ts
│   │   │   │   ├── request.test.tsx
│   │   │   │   ├── request.ts
│   │   │   │   ├── retint.test.ts
│   │   │   │   ├── retint.ts
│   │   │   │   ├── skin.test.ts
│   │   │   │   ├── skin.ts
│   │   │   │   ├── types.ts
│   │   │   │   ├── use-skin-command.ts
│   │   │   │   ├── user-themes.test.ts
│   │   │   │   ├── user-themes.ts
│   │   │   │   ├── vscode.test.ts
│   │   │   │   └── vscode.ts
│   │   │   ├── types/   # 1 files
│   │   │   │   └── minerva.ts
│   │   │   ├── AGENTS.md
│   │   │   ├── global.d.ts
│   │   │   ├── hover-variant.test.ts
│   │   │   ├── main.tsx
│   │   │   ├── minerva-capability-scope.test.ts
│   │   │   ├── minerva-cron-scope.test.ts
│   │   │   ├── minerva-parity.test.ts
│   │   │   ├── minerva-profile-scope.test.ts
│   │   │   ├── minerva.test.ts
│   │   │   ├── minerva.ts
│   │   │   ├── pairing-scope.test.ts
│   │   │   ├── plugin-socket-scope.test.ts
│   │   │   ├── styles.css
│   │   │   ├── vite-env.d.ts
│   │   │   └── webhooks-rest.test.ts
│   │   ├── AGENTS.md
│   │   ├── BUILDING.md
│   │   ├── DESIGN.md
│   │   ├── README.md
│   │   ├── components.json
│   │   ├── electron-builder.config.cjs
│   │   ├── eslint.config.mjs
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── playwright.config.ts
│   │   ├── preview-demo.html
│   │   ├── product-identity.cjs
│   │   ├── product-identity.d.cts
│   │   ├── tsconfig.e2e.json
│   │   ├── tsconfig.electron.json
│   │   ├── tsconfig.json
│   │   ├── update-feed.cjs
│   │   ├── update-feed.d.cts
│   │   ├── vite.config.ts
│   │   ├── vitest.config.ts
│   │   ├── vitest.run-tmp.ts
│   │   └── vitest.setup.ts
│   └── shared/   # 44 files, 1 dirs
│       ├── src/   # 41 files
│       │   ├── ansi.test.ts
│       │   ├── ansi.ts
│       │   ├── backend-scope.ts
│       │   ├── billing-payment-method.test-d.ts
│       │   ├── billing-policy.ts
│       │   ├── billing-types.ts
│       │   ├── catalog-install.ts
│       │   ├── charge-settlement.ts
│       │   ├── color.test.ts
│       │   ├── color.ts
│       │   ├── cron-trigger-controller.ts
│       │   ├── data-url-read-max.ts
│       │   ├── format.test.ts
│       │   ├── format.ts
│       │   ├── fuzzy.test.ts
│       │   ├── fuzzy.ts
│       │   ├── gateway-contract.generated.ts
│       │   ├── gateway-contract.openrpc.json
│       │   ├── gateway-events.ts
│       │   ├── i18n.test.ts
│       │   ├── i18n.ts
│       │   ├── index.ts
│       │   ├── json-rpc-channel.test.ts
│       │   ├── json-rpc-channel.ts
│       │   ├── json-rpc-gateway-connect.test.ts
│       │   ├── json-rpc-gateway-replay.test.ts
│       │   ├── json-rpc-gateway.ts
│       │   ├── model-search-text.test.ts
│       │   ├── model-search-text.ts
│       │   ├── reasoning-effort.test.ts
│       │   ├── reasoning-effort.ts
│       │   ├── reconnect-backoff.test.ts
│       │   ├── reconnect-backoff.ts
│       │   ├── skill-scaffold.test.ts
│       │   ├── skill-scaffold.ts
│       │   ├── skin.ts
│       │   ├── slash.test.ts
│       │   ├── slash.ts
│       │   ├── theme-presets.ts
│       │   ├── translucency.ts
│       │   └── websocket-url.ts
│       ├── eslint.config.mjs
│       ├── package.json
│       └── tsconfig.json
├── assets/   # 10 files, 1 dirs
│   ├── backgrounds/   # 4 files
│   │   ├── squircle-dark.svg
│   │   ├── squircle-light.svg
│   │   ├── squircle-mac-dark.svg
│   │   └── squircle-mac-light.svg
│   ├── banner.png
│   ├── dmg-volume.png
│   ├── icon-master-dark.svg
│   ├── icon-master.svg
│   ├── nous-girl-black.svg
│   └── nous-girl-white.svg
├── contributors/   # 1706 files, 1 dirs
│   ├── emails/   # 1704 files
│   │   ├── .gitkeep
│   │   ├── 0301chris@gmail.com
│   │   ├── 0genlab@users.noreply.github.com
│   │   ├── 0x7s0lt1@protonmail.com
│   │   ├── 0xarkstar@users.noreply.github.com
│   │   ├── 0xprincess@nuconstruct.xyz
│   │   ├── 100132710+Zeus-Deus@users.noreply.github.com
│   │   ├── 100821673+IntrepidBytes@users.noreply.github.com
│   │   ├── 100yenadmin@users.noreply.github.com
│   │   ├── 101180447+cryptoworlldz@users.noreply.github.com
│   │   ├── 10288501+helingjun@users.noreply.github.com
│   │   ├── 1051445024@qq.com
│   │   ├── 109447498+Baophan00@users.noreply.github.com
│   │   ├── 110846601+sy0u1ti@users.noreply.github.com
│   │   ├── 1114149@qq.com
│   │   ├── 112681813+PuvaanRaaj@users.noreply.github.com
│   │   ├── 11388531+Lei-k@users.noreply.github.com
│   │   ├── 114367649+knoal@users.noreply.github.com
│   │   ├── 115599727+schwinguin@users.noreply.github.com
│   │   ├── 116476090+JeffStone69@users.noreply.github.com
│   │   ├── 1185614+dalzio@users.noreply.github.com
│   │   ├── 120675713+Neomail2@users.noreply.github.com
│   │   ├── 123063793+FestoneX@users.noreply.github.com
│   │   ├── 123250512+jmiguellucas@users.noreply.github.com
│   │   ├── 123456hyu@users.noreply.github.com
│   │   ├── 12357213+Halldrix@users.noreply.github.com
│   │   ├── 124019182+KoNit-K@users.noreply.github.com
│   │   ├── 124239570+JackLee992@users.noreply.github.com
│   │   ├── 1244224501@qq.com
│   │   ├── 1244677795@qq.com
│   │   ├── 125409643+vgarlu@users.noreply.github.com
│   │   ├── 1265291278@qq.com
│   │   ├── 127101908+thanhan-a17@users.noreply.github.com
│   │   ├── 128559392+bounce12340@users.noreply.github.com
│   │   ├── 1290231+steveonjava@users.noreply.github.com
│   │   ├── 129692708+huklaa@users.noreply.github.com
│   │   ├── 12981632+philmossman@users.noreply.github.com
│   │   ├── 13265384114@163.com
│   │   ├── 132676556+TheBlueHouse75@users.noreply.github.com
│   │   ├── 1347825413@qq.com
│   │   ├── 1373636680@qq.com
│   │   ├── 13896935+zyz619963502zyz@users.noreply.github.com
│   │   ├── 1393268817@qq.com
│   │   ├── 1396641434@qq.com
│   │   ├── 141555468+salch-cred@users.noreply.github.com
│   │   ├── 1457368987@qq.com
│   │   ├── 146008217+aglowinthefield@users.noreply.github.com
│   │   ├── 147827411+AhmetArif0@users.noreply.github.com
│   │   ├── 150129844+andyst-dev@users.noreply.github.com
│   │   ├── 15167896+2001Y@users.noreply.github.com
│   │   ├── 153183032+lesterlxt@users.noreply.github.com
│   │   ├── 1542452647@qq.com
│   │   ├── 154926636+AdamPlatin123@users.noreply.github.com
│   │   ├── 155116265+psam-717@users.noreply.github.com
│   │   ├── 155588579+spiky02plateau@users.noreply.github.com
│   │   ├── 157689911+itsflownium@users.noreply.github.com
│   │   ├── 158067205+dreamfarer-space@users.noreply.github.com
│   │   ├── 158643445@qq.com
│   │   ├── 1600332149@qq.com
│   │   ├── 163799701+ryrenz@users.noreply.github.com
│   │   ├── 164521089+rainbowgits@users.noreply.github.com
│   │   ├── 165616139+YuYigeng@users.noreply.github.com
│   │   ├── 165816600+finn763@users.noreply.github.com
│   │   ├── 16833782+Fatmylin@users.noreply.github.com
│   │   ├── 1704788159@qq.com
│   │   ├── 1759158233@qq.com
│   │   ├── 1762459322@qq.com
│   │   ├── 188540289+SiaoZeng@users.noreply.github.com
│   │   ├── 189606558+GoldenLoaf24h@users.noreply.github.com
│   │   ├── 1908937833@qq.com
│   │   ├── 1940428933@qq.com
│   │   ├── 195337306+0xGr1mm@users.noreply.github.com
│   │   ├── 19623185@std.stei.itb.ac.id
│   │   ├── 19729650+djsanchezsuarez@users.noreply.github.com
│   │   ├── 1littlecoder@gmail.com
│   │   ├── 2025hcsmile2010@gmail.com
│   │   ├── 203146215+monerostar@users.noreply.github.com
│   │   ├── 205820855+MrMongstad@users.noreply.github.com
│   │   ├── 208280836+ayushmanpadhi@users.noreply.github.com
│   │   ├── 2091538824thx@gmail.com
│   │   ├── 209938808+Danielmuzology@users.noreply.github.com
│   │   ├── 210261288+Christopher-Schulze@users.noreply.github.com
│   │   ├── 21045213+imgali@users.noreply.github.com
│   │   ├── 2119348+dzianisv@users.noreply.github.com
│   │   ├── 214786078+gaoanze888@users.noreply.github.com
│   │   ├── 215755014+Stoltemberg@users.noreply.github.com
│   │   ├── 217837358+Xipong@users.noreply.github.com
│   │   ├── 218190424+keeltrace@users.noreply.github.com
│   │   ├── 221849497+PeaceMaker-best@users.noreply.github.com
│   │   ├── 222165401+Sahilvishnaliya@users.noreply.github.com
│   │   ├── 222331716+CoLaOnline@users.noreply.github.com
│   │   ├── 225291640+camaleonidas@users.noreply.github.com
│   │   ├── 225523158+h4ck200711@users.noreply.github.com
│   │   ├── 2319582736@qq.com
│   │   ├── 232201106@qq.com
│   │   ├── 239388517+100yenadmin@users.noreply.github.com
│   │   ├── 241698038+cucurigoo@users.noreply.github.com
│   │   ├── 2418548+markoub@users.noreply.github.com
│   │   ├── 2436887475@qq.com
│   │   ├── 24758295+StanleyStetson@users.noreply.github.com
│   │   ├── 24831723+anpicasso@users.noreply.github.com
│   │   ├── 249166551+wliu-dev@users.noreply.github.com
│   │   ├── 252427329+rodricksz4h5@users.noreply.github.com
│   │   ├── 260355617@qq.com
│   │   ├── 262373281+vexclawx31@users.noreply.github.com
│   │   ├── 269728612+metamon-p@users.noreply.github.com
│   │   ├── 272618364+MaxFreedomPollard@users.noreply.github.com
│   │   ├── 273605138+jahfaliabdulrahman-dev@users.noreply.github.com
│   │   ├── 275831447+maff-t2b@users.noreply.github.com
│   │   ├── 285090322+willfrombr@users.noreply.github.com
│   │   ├── 285329547+xaviersudre@users.noreply.github.com
│   │   ├── 286182457+Da7-Tech@users.noreply.github.com
│   │   ├── 290877921+pprism13@users.noreply.github.com
│   │   ├── 29206394@users.noreply.github.com
│   │   ├── 293811298+chenfeijiang95-ui@users.noreply.github.com
│   │   ├── 29462570+jordan-thirkle@users.noreply.github.com
│   │   ├── 296402666+ciabata-git@users.noreply.github.com
│   │   ├── 298902573+pierrenode@users.noreply.github.com
│   │   ├── 30048192+mheals@users.noreply.github.com
│   │   ├── 301893261+sagitario-jpn@users.noreply.github.com
│   │   ├── 30426178+Wenfengcheng@users.noreply.github.com
│   │   ├── 3115763429@qq.com
│   │   ├── 311904754+yoyodine-industries@users.noreply.github.com
│   │   ├── 314574126@qq.com
│   │   ├── 320556551+ca-shrimp@users.noreply.github.com
│   │   ├── 321112755+misschloedupont@users.noreply.github.com
│   │   ├── 325334945+r3x443@users.noreply.github.com
│   │   ├── 328204342+trnorga@users.noreply.github.com
│   │   ├── 32961153+gauravsaxena1997@users.noreply.github.com
│   │   ├── 33hodl@users.noreply.github.com
│   │   ├── 355847+Frozen@users.noreply.github.com
│   │   ├── 3605840+Diaspar4u@users.noreply.github.com
│   │   ├── 387700378@qq.com
│   │   ├── 39646042+tarkilhk@users.noreply.github.com
│   │   ├── 3Nya3@users.noreply.github.com
│   │   ├── 4083812+apoapostolov@users.noreply.github.com
│   │   ├── 41980420+d31tcjg@users.noreply.github.com
│   │   ├── 42515890+OOOOOAO@users.noreply.github.com
│   │   ├── 42786356+pmaho@users.noreply.github.com
│   │   ├── 431013+amitcse@users.noreply.github.com
│   │   ├── 445481611@qq.com
│   │   ├── 4469382+etrisnanto@users.noreply.github.com
│   │   ├── 4496266+trevornk@users.noreply.github.com
│   │   ├── 4578560@qq.com
│   │   ├── 46404230+peetteerr@users.noreply.github.com
│   │   ├── 4663659+orcunulutas@users.noreply.github.com
│   │   ├── 4669583+badiyee85@users.noreply.github.com
│   │   ├── 47457359+rudycelekli@users.noreply.github.com
│   │   ├── 47825603+kokhlo@users.noreply.github.com
│   │   ├── 48111293+larrypang@users.noreply.github.com
│   │   ├── 48635783+ennheng@users.noreply.github.com
│   │   ├── 48723787+chuenchen309@users.noreply.github.com
│   │   ├── 50810385+tigercraft4@users.noreply.github.com
│   │   ├── 51525286+Synero@users.noreply.github.com
│   │   ├── 51828767+itnkr@users.noreply.github.com
│   │   ├── 5318600+Willhong@users.noreply.github.com
│   │   ├── 5318happy@users.noreply.github.com
│   │   ├── 55nx954gn6-debug@users.noreply.github.com
│   │   ├── 56281588+LevSky22@users.noreply.github.com
│   │   ├── 5716896+NoTimeforInfinity@users.noreply.github.com
│   │   ├── 57474+albert748@users.noreply.github.com
│   │   ├── 582149912@qq.com
│   │   ├── 602028@ky-tech.com.cn
│   │   ├── 604maestro@protonmail.com
│   │   ├── 60716910+DECRUX9812@users.noreply.github.com
│   │   ├── 6115107+686f6c61@users.noreply.github.com
│   │   ├── 61507425+Julientalbot@users.noreply.github.com
│   │   ├── 619963502@qq.com
│   │   ├── 6306739+s905060@users.noreply.github.com
│   │   ├── 65798732+1052326311@users.noreply.github.com
│   │   ├── 68141859@qq.com
│   │   ├── 6892567+josephsellers@users.noreply.github.com
│   │   ├── 691156824@qq.com
│   │   ├── 7121943+kvnloo@users.noreply.github.com
│   │   ├── 729922845@qq.com
│   │   ├── 79215537+Froraut@users.noreply.github.com
│   │   ├── 805041391@qq.com
│   │   ├── 807847218@qq.com
│   │   ├── 83375058+kama-dev@users.noreply.github.com
│   │   ├── 834563048@qq.com
│   │   ├── 839141308@qq.com
│   │   ├── 840596168@qq.com
│   │   ├── 852938468@qq.com
│   │   ├── 8566250+crazyief@users.noreply.github.com
│   │   ├── 87degrees@87ui-Macmini.local
│   │   ├── 89560945+carlotestor@users.noreply.github.com
│   │   ├── 9063726+Kyzcreig@users.noreply.github.com
│   │   ├── 91088196+MohamadKanso@users.noreply.github.com
│   │   ├── 91889514+jangomango76@users.noreply.github.com
│   │   ├── 92573950+RelaxJonh@users.noreply.github.com
│   │   ├── 92574114+JonthanaHanh@users.noreply.github.com
│   │   ├── 93056348+Markgatcha@users.noreply.github.com
│   │   ├── 94931731+kylecap9@users.noreply.github.com
│   │   ├── 95100522+Jaiminp007@users.noreply.github.com
│   │   ├── 953639086@qq.com
│   │   ├── 97578200+MongLong0214@users.noreply.github.com
│   │   ├── 98612348+jwilson411@users.noreply.github.com
│   │   ├── 98722191+33hodl@users.noreply.github.com
│   │   ├── 99405975+snipecoder@users.noreply.github.com
│   │   ├── Abdi.moya@gmail.com
│   │   ├── Agi-Asi@users.noreply.github.com
│   │   ├── Axmr1@users.noreply.github.com
│   │   ├── B0on@users.noreply.github.com
│   │   ├── BlackishGreen33@users.noreply.github.com
│   │   ├── BonesGit@local
│   │   ├── BorgWrightpcalac@outlook.com
│   │   ├── BrokeSkill@users.noreply.github.com
│   │   ├── BrunoBza@users.noreply.github.com
│   │   ├── Cheri8014@163.com
│   │   ├── Christopher-Schulze@users.noreply.github.com
│   │   ├── Cloeille@users.noreply.github.com
│   │   ├── Collin.Snitchler@pm.me
│   │   ├── Cosmiclady@yandex.ru
│   │   ├── Cryptodombili@gmail.com
│   │   ├── Cyrus@ThreeSixs-Mac-Mini.local
│   │   ├── DDU1222@users.noreply.github.com
│   │   ├── Daniel.lu@bionime.com
│   │   ├── DavidMetcalfe@users.noreply.github.com
│   │   ├── E.Mettsler@gmail.com
│   │   ├── EAbaracus@users.noreply.github.com
│   │   ├── Enough1122@users.noreply.github.com
│   │   ├── Fernstaedtmarco@gmail.com
│   │   ├── Finn763@users.noreply.github.com
│   │   ├── Founder@adecubed.com
│   │   ├── HaisamAbbas@outlook.com
│   │   ├── HoneyTyagii@users.noreply.github.com
│   │   ├── JLHunzicker@gmail.com
│   │   ├── JiaDe-Wu@users.noreply.github.com
│   │   ├── KHALIDagara@users.noreply.github.com
│   │   ├── LauraGPT@users.noreply.github.com
│   │   ├── Lesnak1@users.noreply.github.com
│   │   ├── MH284934@fi365.ort.edu.uy
│   │   ├── MaxFreedomPollard@users.noreply.github.com
│   │   ├── Nagisa-3000@users.noreply.github.com
│   │   ├── Nikola@PlayForm.Cloud
│   │   ├── Olympus.roots@outlook.com
│   │   ├── Paolo@Dylans-Mac-Studio.local
│   │   ├── PavelTajdus@users.noreply.github.com
│   │   ├── PixelAlchemist4@users.noreply.github.com
│   │   ├── RaviTharuma@users.noreply.github.com
│   │   ├── Regina@Andreys-Mac-mini.local
│   │   ├── RichardGuan1@users.noreply.github.com
│   │   ├── Rolf_greger@web.de
│   │   ├── RyderFreeman4Logos@gmail.com
│   │   ├── StanleyStetson@users.noreply.github.com
│   │   ├── Steven.Leath@gmail.com
│   │   ├── Superfly73@users.noreply.github.com
│   │   ├── Synero@users.noreply.github.com
│   │   ├── TEDLANHAM@GMAIL.COM
│   │   ├── TomAce7@users.noreply.github.com
│   │   ├── Totoro-qaq@users.noreply.github.com
│   │   ├── Treytucker05@users.noreply.github.com
│   │   ├── Ufonik88@users.noreply.github.com
│   │   ├── Vocllum@users.noreply.github.com
│   │   ├── Wenfengcheng@users.noreply.github.com
│   │   ├── WojtekMR3@users.noreply.github.com
│   │   ├── XiaoZAZA@users.noreply.github.com
│   │   ├── YLChen-007@users.noreply.github.com
│   │   ├── Zioywishing@users.noreply.github.com
│   │   ├── ZishiW@users.noreply.github.com
│   │   ├── Zoeille@users.noreply.github.com
│   │   ├── ZundamonnoVRChatkaisetu@users.noreply.github.com
│   │   ├── [email protected]
│   │   ├── a.dltorreruiz@gmail.com
│   │   ├── a.majuskel@gmail.com
│   │   ├── a.neyman17@gmail.com
│   │   ├── a.weiker@sap.com
│   │   ├── a2chitect@users.noreply.github.com
│   │   ├── a9@A9deMac-mini.local
│   │   ├── a@l
│   │   ├── a_espinosa@live.com
│   │   ├── aakash.j.abraham@gmail.com
│   │   ├── aakash@plasticlabs.ai
│   │   ├── aameobius@gmail.com
│   │   ├── abcdjmm970703@gmail.com
│   │   ├── abdulsalamalotaibi86@gmail.com
│   │   ├── abhi@adspirer.com
│   │   ├── abhiy3010@gmail.com
│   │   ├── abtion@outlook.com
│   │   ├── actualrat1984@users.noreply.github.com
│   │   ├── ada.a0uew@56.pt
│   │   ├── adam@adamking.me
│   │   ├── adam@exo.ai
│   │   ├── adamfortuna1324@gmail.com
│   │   ├── aditya@cybersapien.xyz
│   │   ├── adleapnet@users.noreply.github.com
│   │   ├── admin@diaoan.xyz
│   │   ├── admin@hankookdnt.com
│   │   ├── adria.arrufat@gmail.com
│   │   ├── adrian.soto6@gmail.com
│   │   ├── adybag14@gmail.com
│   │   ├── afgl_mk93@icloud.com
│   │   ├── afournier@nvidia.com
│   │   ├── afu@openclaw.local
│   │   ├── agent@agents-Mac-mini.local
│   │   ├── agent@dynamicagency.com
│   │   ├── agent@hermes.dev
│   │   ├── agent@nousresearch.com
│   │   ├── agent@openclaw.local
│   │   ├── agentai891@gmail.com
│   │   ├── agents@joinsensie.com
│   │   ├── ahamoudhy@gmail.com
│   │   ├── ahisblessed@users.noreply.github.com
│   │   ├── ahmadalfakeh973@gmail.com
│   │   ├── ahmedaboalayoun0016k@gmail.com
│   │   ├── ahmedmoro@gmail.com
│   │   ├── ahmetsonersancak@anadolu.edu.tr
│   │   ├── ahraz.arifuddin@gmail.com
│   │   ├── aintworth@users.noreply.github.com
│   │   ├── aj@recursant.ai
│   │   ├── ajadvw@icloud.com
│   │   ├── ajbmachon2@gmail.com
│   │   ├── ajfasano@gmail.com
│   │   ├── ajzrva@gmail.com
│   │   ├── akasilvernine@gmail.com
│   │   ├── akitani@akitaninoMac-mini.local
│   │   ├── akshankrithick305@gmail.com
│   │   ├── akulayash1996@gmail.com
│   │   ├── alan.harman-box@burningsuit.co.uk
│   │   ├── alanrbox@gmail.com
│   │   ├── albeight@users.noreply.github.com
│   │   ├── alberto@localhost
│   │   ├── alcibiades.eth@protonmail.com
│   │   ├── alcookephilly@gmail.com
│   │   ├── aleks.clark@gmail.com
│   │   ├── alex-secure@tuta.io
│   │   ├── alex.gazzillo@gmail.com
│   │   ├── alex.moreno161100@gmail.com
│   │   ├── alex@gunsberg.fi
│   │   ├── alex@odbo.co
│   │   ├── alexander.prendota@gmail.com
│   │   ├── alexgong7@outlook.com
│   │   ├── alimbaydoun@gmail.com
│   │   ├── almurat@Almurats-MacBook-Pro.local
│   │   ├── alvaro.sanchez-mariscal@oracle.com
│   │   ├── alzilla22@gmail.com
│   │   ├── amansk@gmail.com
│   │   ├── amdnative@gmail.com
│   │   ├── anablancovicente@hotmail.es
│   │   ├── anatolij.laptev.1991@gmail.com
│   │   ├── and@appz.cloud
│   │   ├── andreausderhood@gmail.com
│   │   ├── andrew.lg.ford@gmail.com
│   │   ├── andrewkang.kr@gmail.com
│   │   ├── andrewwikel@gmail.com
│   │   ├── andrexibiza@gmail.com
│   │   ├── andy.loafoe@gmail.com
│   │   ├── andy@andydeMac-mini-2.local
│   │   ├── angeon922@gmail.com
│   │   ├── aniruddhaadak80@gmail.com
│   │   ├── anmounsi01@gmail.com
│   │   ├── anoop.mehendale@gmail.com
│   │   ├── anpicasso.r@gmail.com
│   │   ├── anpicasso@users.noreply.github.com
│   │   ├── anthony.ai.assistant@gmail.com
│   │   ├── anthony@franciscofrancisco.com
│   │   ├── anton.vykhovanets@icloud.com
│   │   ├── anuoluwakolapo94@gmail.com
│   │   ├── anuvrat.rastogi@sap.com
│   │   ├── apoapostolov@users.noreply.github.com
│   │   ├── arccat114@gmail.com
│   │   ├── ariel@vortexradar.com
│   │   ├── armaandhawan61@gmail.com
│   │   ├── armandasvaicikauskas@protonmail.com
│   │   ├── artiefisher123@gmail.com
│   │   ├── asaxinw@gmail.com
│   │   ├── asscan@189.cn
│   │   ├── assiri@gmail.com
│   │   ├── at@aisec.co.il
│   │   ├── atakan1705@hotmail.com
│   │   ├── atesabdulkadir@outlook.com.tr
│   │   ├── athena@olympus.local
│   │   ├── aurelien.gek@gmail.com
│   │   ├── austinpickett@users.noreply.github.com
│   │   ├── awain7@gmail.com
│   │   ├── aydinhrrs@gmail.com
│   │   ├── aydnoktay@users.noreply.github.com
│   │   ├── ayoub@gmail.com
│   │   ├── ayushnangia16@gmail.com
│   │   ├── azureuser@Main.n1l05aasmpie5onxhehb5y5gra.lx.internal.cloudapp.net
│   │   ├── b.sencan@equalsmoney.com
│   │   ├── b2089766906@gmail.com
│   │   ├── back1992@users.noreply.github.com
│   │   ├── badiyee85@users.noreply.github.com
│   │   ├── baleian90@gmail.com
│   │   ├── bash@opencode.itc.local
│   │   ├── baslam@users.noreply.github.com
│   │   ├── bb@users.noreply.github.com
│   │   ├── bbasketballer75@gmail.com
│   │   ├── bca491935@gmail.com
│   │   ├── bear@bearhuddleston.dev
│   │   ├── bedirhancode@users.noreply.github.com
│   │   ├── beingsabundant@gmail.com
│   │   ├── ben.ross@moov.io
│   │   ├── ben@ben-phillips.net
│   │   ├── ben@whetstone.com.au
│   │   ├── benawad@bens-mbp.attlocal.net
│   │   ├── benbrumbaugh@gmail.com
│   │   ├── benjamin-liang@outlook.com
│   │   ├── benjamin2026-dot@users.noreply.github.com
│   │   ├── benjaminperry6@yahoo.fr
│   │   ├── bennybuoy@users.noreply.github.com
│   │   ├── benoit.lavenier@e-is.pro
│   │   ├── bensheridanedwards@gmail.com
│   │   ├── benyovszky.mate.work@outlook.com
│   │   ├── beplee@users.noreply.github.com
│   │   ├── berkantay.5@gmail.com
│   │   ├── bermasunita6@gmail.com
│   │   ├── berseth.j@gmail.com
│   │   ├── betodepaola@meta.com
│   │   ├── bezerra@live.com
│   │   ├── bgwillwork@outlook.com
│   │   ├── bheji07@gmail.com
│   │   ├── bill3wits@gmail.com
│   │   ├── binshaogg@gmail.com
│   │   ├── biz@topherross.com
│   │   ├── bkashjee@gmail.com
│   │   ├── bkashjee@users.noreply.github.com
│   │   ├── bmtrnavsky@msn.com
│   │   ├── boni.alessandro997@gmail.com
│   │   ├── borje@dqsverige.se
│   │   ├── bot@bkstock.dev
│   │   ├── botuser@Farrens-MacBook-Air.local
│   │   ├── boumagent@gmail.com
│   │   ├── bradmarshall987@users.noreply.github.com
│   │   ├── brandan@wrengineers.com
│   │   ├── brdpedroo@gmail.com
│   │   ├── breakout@protonmail.com
│   │   ├── brian717fr@gmail.com
│   │   ├── brian@brianle.xyz
│   │   ├── brian@bsweatt.com
│   │   ├── brianbaldock@gmail.com
│   │   ├── briansangapta@gmail.com
│   │   ├── brice@brice.net
│   │   ├── brin@shadewaterlabs.com
│   │   ├── brinshadewater@gmail.com
│   │   ├── brooklyn@Brooklyns-MacBook-Air.local
│   │   ├── brooklyn@brooklyn.sh
│   │   ├── brooklyn@nousresearch.com
│   │   ├── brucex2710@gmail.com
│   │   ├── brucexu-eth@users.noreply.github.com
│   │   ├── brunopira@gmail.com
│   │   ├── bsbofmusic@users.noreply.github.com
│   │   ├── builder@phoebie.local
│   │   ├── bwtsafedevstests@proton.me
│   │   ├── byjaps@users.noreply.github.com
│   │   ├── cad@arcabot.ai
│   │   ├── caleb.deleeuw@gmail.com
│   │   ├── calvinnwq@gmail.com
│   │   ├── camil@edka.io
│   │   ├── carl@carltaylor.com.au
│   │   ├── carl@sempervirens.no
│   │   ├── carlotestor@users.noreply.github.com
│   │   ├── carnie-bot@openclaw.local
│   │   ├── carrion256@proton.me
│   │   ├── carstens.d@ajax.systems
│   │   ├── caseyrussell1976@gmail.com
│   │   ├── cassie@omg.lol
│   │   ├── cation98@yahoo.com
│   │   ├── cbabbmanage@gmail.com
│   │   ├── ccowan190@icloud.com
│   │   ├── cdepuy@users.noreply.github.com
│   │   ├── centerid@naver.com
│   │   ├── chancelu@users.noreply.github.com
│   │   ├── chaosxinglong@gmail.com
│   │   ├── charan-rathore@users.noreply.github.com
│   │   ├── charleszhupc@126.com
│   │   ├── chawit.pond@gmail.com
│   │   ├── checo520@outlook.com
│   │   ├── chelsealong@126.com
│   │   ├── chengxizhou6@gmail.com
│   │   ├── chenjin@hermes.local
│   │   ├── chenyang.yl@alibaba-inc.com
│   │   ├── chenzeyan54-commits@users.noreply.github.com
│   │   ├── cherrera73@gmail.com
│   │   ├── chikeokonta@gmail.com
│   │   ├── chinmayrawat15@gmail.com
│   │   ├── chip@agents-DESKTOP-734IST7.local
│   │   ├── chris.bartholomew@vectorize.io
│   │   ├── chris@cuuush.com
│   │   ├── chris@scalelean.com
│   │   ├── chrism@promethean-dynamic.com
│   │   ├── chrispompaemail@gmail.com
│   │   ├── christos@despotak.is
│   │   ├── chrisyoung2005@gmail.com
│   │   ├── chuenlye.leo@gmail.com
│   │   ├── chugiacan@users.noreply.github.com
│   │   ├── cicav@users.noreply.github.com
│   │   ├── citizendev9c@users.noreply.github.com
│   │   ├── cjenkins@scacpa.org
│   │   ├── cjwang@sowork.tw
│   │   ├── ckorhonen@gmail.com
│   │   ├── claude@hanamizuki.tw
│   │   ├── claudio@integra.com
│   │   ├── claudioorjunior@gmail.com
│   │   ├── claw.8op8q@8alias.com
│   │   ├── cloimism@gmail.com
│   │   ├── cluster2@Cluster2s-Mac-Studio.local
│   │   ├── clyu168@126.com
│   │   ├── cmoiccool@users.noreply.github.com
│   │   ├── codemastermilos@gmail.com
│   │   ├── coder@trevhome.local
│   │   ├── codexbt1@gmail.com
│   │   ├── coe0718+tuck@gmail.com
│   │   ├── coe0718@icloud.com
│   │   ├── coffee@coffeebot.dev
│   │   ├── colin@colingreig.com
│   │   ├── connorjosephblack@gmail.com
│   │   ├── contact@danteschrauwen.be
│   │   ├── contact@eliebruno.com
│   │   ├── contact@grahfmusic.com
│   │   ├── contact@jonathanfeller.com
│   │   ├── contact@kavyro.com
│   │   ├── contact@nytemode.com
│   │   ├── contato@webtecnica.com.br
│   │   ├── content@tyfpro.com
│   │   ├── copii.list@gmail.com
│   │   ├── core@lfdm.co
│   │   ├── cortonkwok@gmail.com
│   │   ├── cot.ghw@gmail.com
│   │   ├── crabbemaxim@gmail.com
│   │   ├── craig@shotflame.local
│   │   ├── craigrichardson@Craigs-Mac-mini.local
│   │   ├── crdesign8@hotmail.com
│   │   ├── croycrabtree@gmail.com
│   │   ├── cruzlxyz@gmail.com
│   │   ├── csreyes92@gmail.com
│   │   ├── cto@phrase.local
│   │   ├── cursoragent@cursor.com
│   │   ├── cwt@users.noreply.github.com
│   │   ├── cxxCoolStar@users.noreply.github.com
│   │   ├── cycorld.com@gmail.com
│   │   ├── d.araujo@tjrs.jus.br
│   │   ├── d.hermsmeier@mittwald.de
│   │   ├── d@rko.rs
│   │   ├── d@yiapanis.co
│   │   ├── daedalus@ang.ventures
│   │   ├── dagardner@nvidia.com
│   │   ├── dai.suzuki.829@gmail.com
│   │   ├── dalebetz@users.noreply.github.com
│   │   ├── damian.kluk.92@gmail.com
│   │   ├── dan.brunsdon@gmail.com
│   │   ├── dan@danbennett.me
│   │   ├── daniel.blank@reportsolution.de
│   │   ├── daniel21436@hotmail.com
│   │   ├── daniel@9to5mac.com
│   │   ├── daniel@dasg.ltd
│   │   ├── danielrpike9@gmail.com
│   │   ├── dante32683@users.noreply.github.com
│   │   ├── darkneron@gmx.net
│   │   ├── darrahman@users.noreply.github.com
│   │   ├── das7514@gmail.com
│   │   ├── dasilva.daniel6@gmail.com
│   │   ├── david@convergentdesign.dev
│   │   ├── david@davidkarban.cz
│   │   ├── david@davidtyler.rocks
│   │   ├── david@lexgenius.ai
│   │   ├── dazhang@Davids-Mac-mini.local
│   │   ├── dborodchuk@gmail.com
│   │   ├── dcdexhome@gmail.com
│   │   ├── deadczarvc@users.noreply.github.com
│   │   ├── deathxdefeat@users.noreply.github.com
│   │   ├── deepujain@gmail.com
│   │   ├── degensmoke@gmail.com
│   │   ├── delacaola@users.noreply.github.com
│   │   ├── deltrak@icloud.com
│   │   ├── demerzel@hermes.local
│   │   ├── denis.dresvyanskiy@liebherr.com
│   │   ├── denis.redozubov@gmail.com
│   │   ├── deniska299@gmail.com
│   │   ├── derek.p.moore@gmail.com
│   │   ├── deusyu@users.noreply.github.com
│   │   ├── dev@mikesoft.it
│   │   ├── dev@nousresearch.com
│   │   ├── dev@redeyesolutions.dev
│   │   ├── dev@solovision.local
│   │   ├── developer.kj@gmail.com
│   │   ├── developer@pranab.co.in
│   │   ├── devin@cognition.ai
│   │   ├── devops@77hub.com
│   │   ├── devops@sycamore.group
│   │   ├── dhanesh@users.noreply.github.com
│   │   ├── dhravya@supermemory.com
│   │   ├── dhruv.kejriwal@mccain.com
│   │   ├── dhruv.modi2345@gmail.com
│   │   ├── dhruv.raajjeev@gmail.com
│   │   ├── dhruvkejri9@gmail.com
│   │   ├── diamantejc87@gmail.com
│   │   ├── diatche@gmail.com
│   │   ├── dickson.neoh@gmail.com
│   │   ├── dido.dim@gmail.com
│   │   ├── diegomarino@users.noreply.github.com
│   │   ├── dillontownsel@gmail.com
│   │   ├── dimar@wiseconnex.com
│   │   ├── dinmail@gmail.com
│   │   ├── dixit.tanmay1995@gmail.com
│   │   ├── djbclark@gmail.com
│   │   ├── dmelkk-secondbrain@users.noreply.github.com
│   │   ├── dnethusahan.h05@gmail.com
│   │   ├── dombejar@users.noreply.github.com
│   │   ├── dominicbejar@gmail.com
│   │   ├── dominique.vidja@gmail.com
│   │   ├── donald.superhub@gmail.com
│   │   ├── dongjiang1989@126.com
│   │   ├── doug.jennewein@gmail.com
│   │   ├── doug@buck.co
│   │   ├── dqdung205@gmail.com
│   │   ├── dresvyanskiydenis@gmail.com
│   │   ├── drew.tuzson@uqual.com
│   │   ├── drew@kainotomic.com
│   │   ├── drichar@gmail.com
│   │   ├── drissman@gmail.com
│   │   ├── drkpxl@users.noreply.github.com
│   │   ├── dskwelmcy@163.com
│   │   ├── dstkwll@users.noreply.github.com
│   │   ├── durgun.ismail@gmail.com
│   │   ├── dustin.persek@protonmail.com
│   │   ├── dzhen7454@gmail.com
│   │   ├── e-macgregor@users.noreply.github.com
│   │   ├── e2e@ikbi.test
│   │   ├── eagleyouxiang@gmail.com
│   │   ├── eapwrk@gmail.com
│   │   ├── eazye19@users.noreply.github.com
│   │   ├── ebablick@hpc-gridware.com
│   │   ├── ebulamicheal@gmail.com
│   │   ├── eburlison@me.com
│   │   ├── eddie@eddiewang.me
│   │   ├── edosulai@icloud.com
│   │   ├── edward@you.com
│   │   ├── eeisenst@gmail.com
│   │   ├── efe@arvendigital.com
│   │   ├── egilewski@egilewski.com
│   │   ├── ekzhang1@gmail.com
│   │   ├── elco@thedaoist.gg
│   │   ├── eleanor@intellectronica.net
│   │   ├── elisam@nvidia.com
│   │   ├── ella@cincin.mesh
│   │   ├── ellannjohnson@users.noreply.github.com
│   │   ├── elmar@conradie.co.za
│   │   ├── eloktev@users.noreply.github.com
│   │   ├── emad.alsaba@gmail.com
│   │   ├── email = 615759+mkoistinen@users.noreply.github.com
│   │   ├── eman1369a@gmail.com
│   │   ├── emanuele.cornaggia@gmail.com
│   │   ├── emilio.jesus.lasheras.romero@nttdata.com
│   │   ├── emir.ibrahimbegovic@gmail.com
│   │   ├── emir.saffar@uropenn.se
│   │   ├── emodoteth@gmail.com
│   │   ├── emopilot@163.com
│   │   ├── emrekamay0256@gmail.com
│   │   ├── enchanted0911@users.noreply.github.com
│   │   ├── engineer@gray-knight-m1.local
│   │   ├── epeterpanz@gmail.com
│   │   ├── epicstorage0@gmail.com
│   │   ├── ergorburak33@gmail.com
│   │   ├── eri@plasticlabs.ai
│   │   ├── eric.maddox@outlook.com
│   │   ├── eric@erickornacki.com
│   │   ├── erick@kinnee.net
│   │   ├── erikgieske@gmail.com
│   │   ├── esther@feedmob.com
│   │   ├── etzelvon@users.noreply.github.com
│   │   ├── evan@users.noreply.github.com
│   │   ├── evangonggyf@gmail.com
│   │   ├── evanlee99@qq.com
│   │   ├── everest.kill1@gmail.com
│   │   ├── everm1nd.mail@gmail.com
│   │   ├── eversonx100@gmail.com
│   │   ├── executus.ahli@gmail.com
│   │   ├── extreme0728@gmail.com
│   │   ├── ezell.matt@gmail.com
│   │   ├── f1aggo_macair@f1aggo-macairdeMacBook-Air.local
│   │   ├── f20212766@pilani.bits-pilani.ac.in
│   │   ├── f4lko@pm.me
│   │   ├── fabiantax@hotmail.com
│   │   ├── fabiomotta@gmail.com
│   │   ├── falcon.ortiz11@gmail.com
│   │   ├── fangliquan@oppo.com
│   │   ├── fangliquan@qq.com
│   │   ├── fangliquanflq@users.noreply.github.com
│   │   ├── fanyu@moonshot.cn
│   │   ├── fatbigpig979@gmail.com
│   │   ├── fattchris@users.noreply.github.com
│   │   ├── fazerluga@gmail.com
│   │   ├── fboutboul@free.fr
│   │   ├── fedeb703@gmail.com
│   │   ├── felipe.cavalcanti.rj@gmail.com
│   │   ├── felix@opper.ai
│   │   ├── felixmelon@gmail.com
│   │   ├── fengtianyu_danny@163.com
│   │   ├── feralmode@gmail.com
│   │   ├── fernandrewm@gmail.com
│   │   ├── fidiasfeliciano@MacBook-Pro.local
│   │   ├── finance@fasttvltd.com
│   │   ├── fkdls112@users.noreply.github.com
│   │   ├── floatingrain@yeah.net
│   │   ├── florianvalade@Florians-Mac-mini.local
│   │   ├── fmy3@qq.com
│   │   ├── forkbert@users.noreply.github.com
│   │   ├── francesco@carucci.org
│   │   ├── francip@kortexa.ai
│   │   ├── franciscombautista2015@gmail.com
│   │   ├── fraser.humphries@gmail.com
│   │   ├── fred.vanwagenen@gmail.com
│   │   ├── fred0m@users.noreply.github.com
│   │   ├── frendo.wu@gmail.com
│   │   ├── fukutake@convi.ne.jp
│   │   ├── funky@hera.local
│   │   ├── funkyotc@gmail.com
│   │   ├── g.atkinson112@gmail.com
│   │   ├── g3org3yo@gmail.com
│   │   ├── gabbo@gengar.tech
│   │   ├── gabbyong@google.com
│   │   ├── gabriel@gabotronics.com
│   │   ├── gameoverhf12@gmail.com
│   │   ├── gaoanze888@gmail.com
│   │   ├── gaoanze@meituan.com
│   │   ├── gas@users.noreply.github.com
│   │   ├── gc@erek.ai
│   │   ├── geoffreybutler94@gmail.com
│   │   ├── george@parallel.ai
│   │   ├── gercamjr.dev@gmail.com
│   │   ├── getkolt@gmail.com
│   │   ├── gh.chiller@pm.me
│   │   ├── ghislain.lemeur@gmail.com
│   │   ├── gigakun@agentmail.to
│   │   ├── gijs@digitalbase.eu
│   │   ├── git.commits@tancou.me
│   │   ├── git@gottz.de
│   │   ├── git@hode.co.uk
│   │   ├── git@lunarnexus.com
│   │   ├── gitea@stelter.it
│   │   ├── github.commits@widow.cc
│   │   ├── github@00b.tech
│   │   ├── github@0bull.net
│   │   ├── github@doryani.cloud
│   │   ├── github@eric-n.com
│   │   ├── github@lemieux.vip
│   │   ├── githubespresso407@users.noreply.github.com
│   │   ├── gitong@gmail.com
│   │   ├── gkd2323c@users.noreply.github.com
│   │   ├── gkgibeau@gmail.com
│   │   ├── gkhn.yldrmlr@gmail.com
│   │   ├── glass.garrett15@protonmail.com
│   │   ├── glitchbunny0@proton.me
│   │   ├── globalveterinary@gmail.com
│   │   ├── gnani.nutakki@gmail.com
│   │   ├── gobeumsu@gmail.com
│   │   ├── gokhansarapevi@gmail.com
│   │   ├── goktugvatandas@gmail.com
│   │   ├── gonzalofrancoceballos@Gonzalos-Mac-mini.local
│   │   ├── googio@serply.io
│   │   ├── gopal@hermes.agent
│   │   ├── greg@border0.com
│   │   ├── grkt@ppmz.com
│   │   ├── gshall@pm.me
│   │   ├── guanquill@gmail.com
│   │   ├── guilherme@artiles.com.br
│   │   ├── guilherme@guilhermeaguiar.com
│   │   ├── guillaumepeypin@hotmail.fr
│   │   ├── gunwoo@wustl.edu
│   │   ├── guoyu.li@lcfuturecenter.com
│   │   ├── gus@Mac.lan
│   │   ├── guy@wyrdrune.com
│   │   ├── h-chenbin@voyah.com.cn
│   │   ├── haakamsingh21@gmail.com
│   │   ├── haidong.jiang@qq.com
│   │   ├── haiyimei@gmail.com
│   │   ├── hakan.baysal@trmix.com
│   │   ├── halaprix@users.noreply.github.com
│   │   ├── halldrix@users.noreply.github.com
│   │   ├── handnew@hotmail.com
│   │   ├── handnewb@users.noreply.github.com
│   │   ├── hang.li@tcredit.com
│   │   ├── hanqshih@gmail.com
│   │   ├── hans@groupg.org
│   │   ├── haowang@HaodeMac-mini.lan
│   │   ├── harp@hermz580.dev
│   │   ├── harrison@medmetricsrx.com
│   │   ├── harrison@succession.bio
│   │   ├── harrylabsj@gmail.com
│   │   ├── harrylabsj@users.noreply.github.com
│   │   ├── harsha@usethread.io
│   │   ├── harshkamdar67@gmail.com
│   │   ├── hass.khalife@gmail.com
│   │   ├── hassanraza.work@gmail.com
│   │   ├── hayden.moulds@rollerdigital.com
│   │   ├── hbasheer@student.42abudhabi.ae
│   │   ├── hcnimi@gmail.com
│   │   ├── heavenlyren@gmail.com
│   │   ├── hectorsuzanne@gmail.com
│   │   ├── hej@romell.se
│   │   ├── hello@augustinbrun.com
│   │   ├── hello@ianks.com
│   │   ├── hello@jeromeiveson.com
│   │   ├── hello@jpanganiban.com
│   │   ├── hello@martinleclercq.fr
│   │   ├── hello@naterichardson.com
│   │   ├── hello@shehjad.dev
│   │   ├── hello@zaar.me
│   │   ├── hellofrommorgan@users.noreply.github.com
│   │   ├── henrino3@gmail.com
│   │   ├── hereicq@users.noreply.github.com
│   │   ├── hermes-agent@localhost
│   │   ├── hermes-agent@nous.local
│   │   ├── hermes-agent@nousresearch.com
│   │   ├── hermes-agent@users.noreply.local
│   │   ├── hermes-fleet-fix@localhost
│   │   ├── hermes-patch-audit@example.invalid
│   │   ├── hermes-pr@nousresearch.com
│   │   ├── hermes@dasg.ltd
│   │   ├── hermes@ecl.400iso.net
│   │   ├── hermes@kortify.local
│   │   ├── hermes@lift-off.co.uk
│   │   ├── hermes@local
│   │   ├── hermes@mingjing.dev
│   │   ├── hermes@server.local
│   │   ├── hermes@turpaud.com
│   │   ├── hermesagent424@gmail.com
│   │   ├── hfsearcy@gmail.com
│   │   ├── hgwangyongli@gmail.com
│   │   ├── hi@retropixel.app
│   │   ├── hi@tairasim.com
│   │   ├── hill.chitsanupong@gmail.com
│   │   ├── hiltner.andreas@gmail.com
│   │   ├── hinablue@gmail.com
│   │   ├── hjharris1@gmail.com
│   │   ├── holny@foxmail.com
│   │   ├── holny@users.noreply.github.com
│   │   ├── hongzhennan@outlook.com
│   │   ├── hotragn.pettugani_2024@woxsen.edu.in
│   │   ├── hteo1337@gmail.com
│   │   ├── htkt82ephone@gmail.com
│   │   ├── hubin-ll@foxmail.com
│   │   ├── hugomoreiradecarvalho@gmail.com
│   │   ├── hukla25@gmail.com
│   │   ├── humdrum00001010@gmail.com
│   │   ├── hunter.c.yeagley@outlook.com
│   │   ├── hunter@mail.com
│   │   ├── hustwkr@users.noreply.github.com
│   │   ├── hyperion@bathaeedunne.com
│   │   ├── hzyangming1@corp.netease.com
│   │   ├── iain@orangesquash.org.uk
│   │   ├── iammotivated@gmail.com
│   │   ├── iamontheinternet@yahoo.com
│   │   ├── iamostadev@icloud.com
│   │   ├── ibmcloudvps@protonmail.com
│   │   ├── icocode@users.noreply.github.com
│   │   ├── idrisalmalki@Idriss-MacBook-Air.local
│   │   ├── ignaciogabrielchiappero@gmail.com
│   │   ├── ijnotion@pm.me
│   │   ├── ileocorp@gmail.com
│   │   ├── ilovethevikings@yahoo.com
│   │   ├── info.rhodiz@gmail.com
│   │   ├── info@bergmann89.de
│   │   ├── info@datachainsystems.com
│   │   ├── info@moodtune.fr
│   │   ├── iniak@iniakdeMac-mini.local
│   │   ├── ipkharitonov@gmail.com
│   │   ├── ipriyaaanshu@users.noreply.github.com
│   │   ├── isak@ialogics.com
│   │   ├── ishan@supreme-god.dev
│   │   ├── ishangodawatta@gmail.com
│   │   ├── isheng-eqi@users.noreply.github.com
│   │   ├── iskysun96@gmail.com
│   │   ├── israel.lot@gmail.com
│   │   ├── italo.feernandes@gmail.com
│   │   ├── itkingtao@126.com
│   │   ├── itsflownium@users.noreply.github.com
│   │   ├── itskaism@users.noreply.github.com
│   │   ├── itzhak.pan@gmail.com
│   │   ├── jaap20035@outlook.com
│   │   ├── jack@powries.com
│   │   ├── jackal991@users.noreply.github.com
│   │   ├── jackijianxa@users.noreply.github.com
│   │   ├── jackoconner55@icloud.com
│   │   ├── jackulau@users.noreply.github.com
│   │   ├── jacob.hausler@gmail.com
│   │   ├── jaimemarques93@icloud.com
│   │   ├── jake.tracey@noice.net.au
│   │   ├── jakobbjelver@gmail.com
│   │   ├── jakobdylanc@gmail.com
│   │   ├── jakub.wolniewicz@gmail.com
│   │   ├── james@keppylab.com
│   │   ├── james@terminaloutcomes.com
│   │   ├── jamesmatheson35@gmail.com
│   │   ├── jan.hranicky@seznam.cz
│   │   ├── janig88@gmail.com
│   │   ├── janviernine@users.noreply.github.com
│   │   ├── jaretbottoms@gmail.com
│   │   ├── jasmine@smfworks.com
│   │   ├── jason.mow@gmail.com
│   │   ├── jason@runninwithitmarketing.com
│   │   ├── jason@webdevtoday.com
│   │   ├── jasoncornell76@gmail.com
│   │   ├── jasonfang1993@users.noreply.github.com
│   │   ├── jazzwu@163.com
│   │   ├── jcjc81@users.noreply.github.com
│   │   ├── jdgg777@users.noreply.github.com
│   │   ├── jdkabattles@gmail.com
│   │   ├── jean.v1803@gmail.com
│   │   ├── jeff.mettel@gmail.com
│   │   ├── jeffrey.ying86@live.com
│   │   ├── jeffreyjaguimit@gmail.com
│   │   ├── jeremy.randria@gmail.com
│   │   ├── jerry.ytp@gmail.com
│   │   ├── jerry@hermes.local
│   │   ├── jerry@jerrygooch.com
│   │   ├── jesse.casco@gmail.com
│   │   ├── jesse@sageware.io
│   │   ├── jethachan@gmail.com
│   │   ├── jevin@jevin.org
│   │   ├── jexbow@foxmail.com
│   │   ├── jfduarte09@gmail.com
│   │   ├── jfm@laposte.net
│   │   ├── jfmusa2024@gmail.com
│   │   ├── jiancheng@gmail.com
│   │   ├── jibinv@nvidia.com
│   │   ├── jinglun010@gmail.com
│   │   ├── jinli.yl@alibaba-inc.com
│   │   ├── jinshi.zjs@antgroup.com
│   │   ├── jinultimate@JinUltimates-MacBook-Air.local
│   │   ├── jiqing.liu@whu.edu.cn
│   │   ├── jj@duckboat.ai
│   │   ├── jkobject@gmail.com
│   │   ├── joaomarcosdias444@gmail.com
│   │   ├── joby@ellingtonlife.com
│   │   ├── jodybagdonas@gmail.com
│   │   ├── joel.taylor@ccmschools.edu.au
│   │   ├── joeljigo3@gmail.com
│   │   ├── joey.wirz@proton.me
│   │   ├── joezhang@outlook.com
│   │   ├── johann@Mac.lan
│   │   ├── john.kattenhorn.personal@gmail.com
│   │   ├── johnsonafuye@gmail.com
│   │   ├── jollyroger1480@gmail.com
│   │   ├── jon@cromulent.dk
│   │   ├── jonathan@wolftacdigital.com
│   │   ├── jordan.mymail@gmail.com
│   │   ├── jordan@boredsexy.com
│   │   ├── jordanh@nvidia.com
│   │   ├── jordyelfferich15@gmail.com
│   │   ├── jorkeyliu@gmail.com
│   │   ├── joseleos@gmail.com
│   │   ├── josh@withvariable.com
│   │   ├── joshua@amokk.net
│   │   ├── joshuadavidfairbank@gmail.com
│   │   ├── jquesnelle@gmail.com
│   │   ├── jr.razmus@gmail.com
│   │   ├── jr@trustcyber.ca
│   │   ├── jrcrittenden@gmail.com
│   │   ├── jrfbch@gmail.com
│   │   ├── jskang@lablup.com
│   │   ├── juliancruzet@users.noreply.github.com
│   │   ├── jun@junho.co
│   │   ├── junhaowanggg@gmail.com
│   │   ├── junie@jetbrains.com
│   │   ├── justin.t.adkins@gmail.com
│   │   ├── justin@actual.computer
│   │   ├── justin@actual.inc
│   │   ├── justin@bowes.org
│   │   ├── justinjohnson25600@users.noreply.github.com
│   │   ├── kaiyisg@yahoo.com.sg
│   │   ├── kalice-vi@users.noreply.github.com
│   │   ├── kalice@users.noreply.github.com
│   │   ├── kaloyan.chernev@aifnet.com
│   │   ├── kamon@gao-ai.com
│   │   ├── kaneko@pxls.co.jp
│   │   ├── kanso1245@gmail.com
│   │   ├── kascorp@gmail.com
│   │   ├── katie@lightpanda.io
│   │   ├── kaziel@gmail.com
│   │   ├── kbaicai@qq.com
│   │   ├── kboxstar@gmail.com
│   │   ├── kelsia014@gmail.com
│   │   ├── kendrick.kester@gmail.com
│   │   ├── kerrz202020@gmail.com
│   │   ├── keviea@gmail.com
│   │   ├── kevin@fleetsmarts.net
│   │   ├── kevin@meinon.de
│   │   ├── kevin@vlzholdings.com
│   │   ├── kevinbanjo@gmail.com
│   │   ├── kevinfizu@gmail.com
│   │   ├── kgparadzayi@gmail.com
│   │   ├── khanhngoo3116@gmail.com
│   │   ├── khlopkov93@users.noreply.github.com
│   │   ├── kingdomwarrior23@gmail.com
│   │   ├── kinsonnee@gmail.com
│   │   ├── klaus@suppan-design.ch
│   │   ├── kohjunhao0119@gmail.com
│   │   ├── kokhlo@users.noreply.github.com
│   │   ├── koltyj@users.noreply.github.com
│   │   ├── komzpa@gmail.com
│   │   ├── konit.block@protonmail.com
│   │   ├── konit@users.noreply.github.com
│   │   ├── konrad.stawiski@umed.lodz.pl
│   │   ├── konsisumer@users.noreply.github.com
│   │   ├── konstantin.khlopkov93@gmail.com
│   │   ├── kosta963@gmail.com
│   │   ├── kouyichi@users.noreply.github.com
│   │   ├── krapwoo@gmail.com
│   │   ├── kray@block.xyz
│   │   ├── kritcha.b+github@dgtpsn.com
│   │   ├── krjhawks@gmail.com
│   │   ├── krzysztof.radzikowski@gmail.com
│   │   ├── ksatha113@gmail.com
│   │   ├── kshitij@k4poor.dev
│   │   ├── kshitij@users.noreply.github.com
│   │   ├── kshitijkapoor0611@gmail.com
│   │   ├── kshitijkapoorr@gmail.com
│   │   ├── kuangmi@deeparchi.com
│   │   ├── kuangmi@nudge.com.cn
│   │   ├── kubolko@users.noreply.github.com
│   │   ├── kudi3699@gmail.com
│   │   ├── kun.tao2011@gmail.com
│   │   ├── kwang@Kangs-Mac-mini.local
│   │   ├── laithweinberger@gmail.com
│   │   ├── lakshya.agarwal@tavily.com
│   │   ├── lamjj622009225@gmail.com
│   │   ├── lancaster.xuan@gmail.com
│   │   ├── landaun@gmail.com
│   │   ├── lanyusea@gmail.com
│   │   ├── laroberts@hchb.com
│   │   ├── latdani@gmail.com
│   │   ├── laura@localhost
│   │   ├── lavie@local
│   │   ├── lavinia.beghini@genialcare.com.br
│   │   ├── lawrence@hydra-flow.co.uk
│   │   ├── lawrenncecharlotte@gmail.com
│   │   ├── lazy-idler@users.noreply.github.com
│   │   ├── leggettsteven@gmail.com
│   │   ├── leo@gtmcore.ai
│   │   ├── leocamilo@me.com
│   │   ├── lepetitprince716-prog@users.noreply.github.com
│   │   ├── lepetitprince716@gmail.com
│   │   ├── lepton233@proton.me
│   │   ├── lesbetes28@gmail.com
│   │   ├── lexharddrive69@gmail.com
│   │   ├── lexuandinhct@gmail.com
│   │   ├── lg_329@163.com
│   │   ├── li-lizhe@noreply.github.com
│   │   ├── lidangjiang@gmail.com
│   │   ├── lilShawtty@qq.com
│   │   ├── limu.mzm@bytedance.com
│   │   ├── ling.hongwei@outlook.com
│   │   ├── linhk8@mail2.sysu.edu.cn
│   │   ├── linux2011@qq.com
│   │   ├── liqiping@msh.team
│   │   ├── liruixinch@outlook.com
│   │   ├── liyunlong@nemo.video
│   │   ├── llibeel1@gmail.com
│   │   ├── loahnisk@gmail.com
│   │   ├── lofibrainwav@users.noreply.github.com
│   │   ├── lorencato23@gmail.com
│   │   ├── louis.anson.s@gmail.com
│   │   ├── luc@provencher.family
│   │   ├── lucas.fernandes.df@gmail.com
│   │   ├── lucas@policastromd.com
│   │   ├── lucaskvasir@duck.com
│   │   ├── lucasxavier926@gmail.com
│   │   ├── lucasyee999@gmail.com
│   │   ├── lucvan@gmail.com
│   │   ├── luiz@lermf.org
│   │   ├── lukas.buck@e-mail.de
│   │   ├── luke@claw3d.ai
│   │   ├── lumina@douno.it
│   │   ├── luna@codeforce.cl
│   │   ├── luna@hermes.local
│   │   ├── luoxiao6645@gmail.com
│   │   ├── lvabarajithan@gmail.com
│   │   ├── ly-wang19@users.noreply.github.com
│   │   ├── lyonrt@gmail.com
│   │   ├── lyonrt@icloud.com
│   │   ├── m.hernanda95@gmail.com
│   │   ├── m.p.szczygiel@gmail.com
│   │   ├── m.varnskuehler@gmail.com
│   │   ├── m296064@rohpccpu21.mayo.edu
│   │   ├── maartendormenatteysen@hotmail.com
│   │   ├── macd@google.com
│   │   ├── maciej.lisiewski@gmail.com
│   │   ├── madpower2000@gmail.com
│   │   ├── magnus.lundstedt@infidyne.com
│   │   ├── magnus919@pm.me
│   │   ├── mahgoubs@gmail.com
│   │   ├── mail.liangyang@gmail.com
│   │   ├── mail@cedric-ziel.com
│   │   ├── maly.dan@gmail.com
│   │   ├── mamagnus00@gmail.com
│   │   ├── manis@aivelho.local
│   │   ├── mannnrachman@users.noreply.github.com
│   │   ├── marcolivier@gmail.com
│   │   ├── marcoscarlomagno1@gmail.com
│   │   ├── mariano.nicolini@lambdaclass.com
│   │   ├── mariobgsp@gmail.com
│   │   ├── mariobgsp@users.noreply.github.com
│   │   ├── mark@svavnc.com
│   │   ├── marketing@cflow.co.kr
│   │   ├── markgatcha@users.noreply.github.com
│   │   ├── markmnl@fmsg.io
│   │   ├── markrockminster@M1-U-48-128.local
│   │   ├── markus@amhomenet.de
│   │   ├── markvlcek@gmail.com
│   │   ├── martin.mogis@gmail.com
│   │   ├── martin@tinetwork.com
│   │   ├── marynych.ivan@icloud.com
│   │   ├── marzukia@users.noreply.github.com
│   │   ├── mason@masontanguay.com
│   │   ├── massafra.domenico@hotmail.com
│   │   ├── materemias@gmail.com
│   │   ├── mathias@gorf.de
│   │   ├── mathieurossignol73@gmail.com
│   │   ├── matt.strawbridge@lotuscollective.ai
│   │   ├── mattieu.jerome@gmail.com
│   │   ├── mattlutz4@gmail.com
│   │   ├── mattmiller@comfy.org
│   │   ├── mattshapsss@gmail.com
│   │   ├── matvey.sakhnenko03@icloud.com
│   │   ├── maximal04040404@gmail.com
│   │   ├── maximusttt@gmail.com
│   │   ├── mbrooks@slack-corp.com
│   │   ├── mchermes@edu.dreamcatcher.ai
│   │   ├── mcjoys@users.noreply.github.com
│   │   ├── me@alvin.tech
│   │   ├── me@charlesji.com
│   │   ├── me@eminboydak.com
│   │   ├── me@kitsonkelly.com
│   │   ├── me@spencermcguire.com
│   │   ├── med.hamman9@gmail.com
│   │   ├── megusta52@proton.me
│   │   ├── mehmet.kar@std.yildiz.edu.tr
│   │   ├── mehrzad.karami@gmail.com
│   │   ├── menglipeng@gmail.com
│   │   ├── mengtanx@gmail.com
│   │   ├── mengyuyuan@users.noreply.github.com
│   │   ├── menhguin@users.noreply.github.com
│   │   ├── metamind@kakao.com
│   │   ├── mfurkanakinci@gmail.com
│   │   ├── mia@jgwill.com
│   │   ├── michael@empowerlo.com
│   │   ├── michael@example.com
│   │   ├── michael@smfworks.com
│   │   ├── michael@wve.nl
│   │   ├── michaelalexanderknaap@gmail.com
│   │   ├── michaelsam00@yahoo.com
│   │   ├── michaelweisman@Michaels-Mac-Studio.local
│   │   ├── michaelzelbel@users.noreply.github.com
│   │   ├── michel.alexander@gmail.com
│   │   ├── mihaly.schroth@gmail.com
│   │   ├── mike@mlsmith.net
│   │   ├── mike@vorburger.ch
│   │   ├── mikedemott@Mikes-Mac-mini.local
│   │   ├── mikeest1972@gmail.com
│   │   ├── milicevicandrej@yahoo.com
│   │   ├── minh@alpon.xyz
│   │   ├── miniadmin@skshim-mini.local
│   │   ├── misterdas@gmail.com
│   │   ├── mjolley9@gmail.com
│   │   ├── mkoduri73@gmail.com
│   │   ├── mmcclean@amazon.com
│   │   ├── moeadham@gmail.com
│   │   ├── mohamed.origami@gmail.com
│   │   ├── moisesvs84@gmail.com
│   │   ├── mojomast@users.noreply.github.com
│   │   ├── moken627-hub@users.noreply.github.com
│   │   ├── mollusk@users.noreply.github.com
│   │   ├── moonlight-lupin@users.noreply.github.com
│   │   ├── mooserini@users.noreply.github.com
│   │   ├── motoblurr@users.noreply.github.com
│   │   ├── mozi@askaconsult.com
│   │   ├── mpetrelli@gmail.com
│   │   ├── mrabsaroka@gmail.com
│   │   ├── mrgraphitem@gmail.com
│   │   ├── mromano3@ad.engr.wisc.edu
│   │   ├── mrwanstudio@gmail.com
│   │   ├── mrz@mrzlab630.pw
│   │   ├── mschwab@nvidia.com
│   │   ├── mudreac@gmail.com
│   │   ├── muhammad.gcs@gmail.com
│   │   ├── muhammadfurqan0100@gmail.com
│   │   ├── muhammadnizamuddinaulia@gmail.com
│   │   ├── muhammedeminkamay92@gmail.com
│   │   ├── mvalentin@valensys.net
│   │   ├── mx.indigo.karasu@gmail.com
│   │   ├── mxd383@student.bham.ac.uk
│   │   ├── mycodeisbad@gmail.com
│   │   ├── mykeura@hotmail.com
│   │   ├── n931@qq.com
│   │   ├── nabil@techilaservices.com
│   │   ├── nagornyy.o@gmail.com
│   │   ├── namredips@gmail.com
│   │   ├── nanakoice@NanakoIces-Mac-mini.local
│   │   ├── naqerl@users.noreply.github.com
│   │   ├── nate@atxlakescapes.com
│   │   ├── nate@vulcan-tech.com
│   │   ├── nathanielcrush51@gmail.com
│   │   ├── nawfal.fardana@dana.id
│   │   ├── nealzhou@me.com
│   │   ├── necipaksahin056@gmail.com
│   │   ├── neel.patel@ramp.com
│   │   ├── neel49@users.noreply.github.com
│   │   ├── neil@lannscapital.com
│   │   ├── neocode24@gmail.com
│   │   ├── netease@pricegov.local
│   │   ├── newton@agent.local
│   │   ├── nformenton@Nicolass-MacBook-Air.local
│   │   ├── nformenton@gmail.com
│   │   ├── nguyenngoctinh011258@gmail.com
│   │   ├── nguyentien01634@gmail.com
│   │   ├── nicecuprani@gmail.com
│   │   ├── nicholas.mariani@hotmail.it
│   │   ├── nickkarhan@users.noreply.github.com
│   │   ├── nicochase@users.noreply.github.com
│   │   ├── nicolaj.bjerregaard1996@gmail.com
│   │   ├── nicolasdmolina76@gmail.com
│   │   ├── nikita.barkov@jetbrains.com
│   │   ├── nikkoxgonzales@users.noreply.github.com
│   │   ├── nitishagar@users.noreply.github.com
│   │   ├── niudakok@users.noreply.github.com
│   │   ├── nkreadly@gmail.com
│   │   ├── nmediaie@gmail.com
│   │   ├── nmurray@gmail.com
│   │   ├── nnqbao@gmail.com
│   │   ├── nntruonghan@gmail.com
│   │   ├── noequal666@gmail.com
│   │   ├── nolanchic@gmail.com
│   │   ├── noname666666666@ya.ru
│   │   ├── noreply@anthropic.com
│   │   ├── noreply@codebuff.com
│   │   ├── noreply@pacificcloudsolutions.example
│   │   ├── normanking@me.com
│   │   ├── notwitcheer@users.noreply.github.com
│   │   ├── nsovipgl@gmail.com
│   │   ├── nwadwa@gmail.com
│   │   ├── nyaruko@hermes
│   │   ├── nypyouxiang@163.com
│   │   ├── obtitus@gmail.com
│   │   ├── octaviomagaia@hotmail.com
│   │   ├── octopustank@foxmail.com
│   │   ├── octy@octys.local
│   │   ├── ofer@openclaw.ai
│   │   ├── officialasishkumar@gmail.com
│   │   ├── ohs2251@naver.com
│   │   ├── ojassharma16@gmail.com
│   │   ├── okalentiev@gmail.com
│   │   ├── omarlopz1985@gmail.com
│   │   ├── omid3098@gmail.com
│   │   ├── omidzaferi@gmail.com
│   │   ├── onur.m.aycicek@gmail.com
│   │   ├── openclaw@Jonas-Mac-Studio.local
│   │   ├── openclaww@gmail.com
│   │   ├── opsdownn@gmail.com
│   │   ├── orangercc@gmail.com
│   │   ├── osgeek90@gmail.com
│   │   ├── otstructures@gmail.com
│   │   ├── ourines@icloud.com
│   │   ├── p.kirkbride@me.com
│   │   ├── p.minervini@gmail.com
│   │   ├── pa.sen@outlook.com
│   │   ├── pablopazosp3@gmail.com
│   │   ├── pan.luo@ubc.ca
│   │   ├── panding99@outlook.com
│   │   ├── pantinor@redhat.com
│   │   ├── panyaozhen@360.cn
│   │   ├── parkchan0302@gmail.com
│   │   ├── pasmud@users.noreply.github.com
│   │   ├── patrickeliasrs@gmail.com
│   │   ├── patrickg21212@gmail.com
│   │   ├── patrickmuller@outlook.com
│   │   ├── patryk.kopycinski@elastic.co
│   │   ├── paul.lesyuk@gmail.com
│   │   ├── paul@21million.ad
│   │   ├── paula@smfworks.com
│   │   ├── paulapsp157@gmail.com
│   │   ├── paularobertson@gmail.com
│   │   ├── paultaki@gmail.com
│   │   ├── pbaker@cteh.com
│   │   ├── peace@trippyogi.com
│   │   ├── pengcube@gmail.com
│   │   ├── penginman@users.noreply.github.com
│   │   ├── perqin@moego.pet
│   │   ├── perqinxie@gmail.com
│   │   ├── phantomthedog@users.noreply.github.com
│   │   ├── phixxation@gmail.com
│   │   ├── phm543@gmail.com
│   │   ├── phull@phullcutz.de
│   │   ├── pink@macmini-hermes.local
│   │   ├── piyushbag4@gmail.com
│   │   ├── plntrprotocol@gmail.com
│   │   ├── pooyan6@gmail.com
│   │   ├── poponline63@gmail.com
│   │   ├── portavales@gmail.com
│   │   ├── potatosaladx@gmail.com
│   │   ├── pouya.ataei.7@gmail.com
│   │   ├── ppoppo2051@gmail.com
│   │   ├── praneshnikhar@gmail.com
│   │   ├── praxis1244@gmail.com
│   │   ├── prodrifterdk@pop-os.tailc64d14.ts.net
│   │   ├── professorpalmer9@gmail.com
│   │   ├── projetsjsl@gmail.com
│   │   ├── prontsevich@gmail.com
│   │   ├── protas.box@icloud.com
│   │   ├── pry@privacydied.net
│   │   ├── punyko8@users.noreply.github.com
│   │   ├── pushand@foxmail.com
│   │   ├── pwblais@gmail.com
│   │   ├── qazasdsdqaza@users.noreply.github.com
│   │   ├── qhs19950124@outlook.com
│   │   ├── qixuancao36@gmail.com
│   │   ├── qlskssk@gmail.com
│   │   ├── qlyf@QLYFdeMacBook-Air.local
│   │   ├── quangphucqp@gmail.com
│   │   ├── quexl1@chinatelecom.cn
│   │   ├── qwertyuiop97@users.noreply.github.com
│   │   ├── r.vecchi92@gmail.com
│   │   ├── raajkumars@users.noreply.github.com
│   │   ├── rafael.zendron22@gmail.com
│   │   ├── rafael@amora.com.br
│   │   ├── ragingbullniu@gmail.com
│   │   ├── rahlquist@users.noreply.github.com
│   │   ├── rain@synth.kitchen
│   │   ├── rajitskhanna@gmail.com
│   │   ├── ramarivera@gmail.com
│   │   ├── randy@heroictek.com
│   │   ├── rayblennerhassett@gmail.com
│   │   ├── razsoc.01@gmail.com
│   │   ├── razultull@gmail.com
│   │   ├── rborkows@gmail.com
│   │   ├── rcarratalasanchez@gmail.com
│   │   ├── redpiggy-cyber@users.noreply.github.com
│   │   ├── regardv4life@gmail.com
│   │   ├── reinbeumer@gmail.com
│   │   ├── reinelt@rt-experts.de
│   │   ├── reneisaipa@gmail.com
│   │   ├── rg@replygirl.club
│   │   ├── rgerrish@outlook.com
│   │   ├── riandra@mrscraper.com
│   │   ├── ricardo.mendes@maiolabs.ai
│   │   ├── ricardpons@me.com
│   │   ├── richard.ham@live.com
│   │   ├── richard@venturi.systems
│   │   ├── richard@workflowgroup.com
│   │   ├── richardhojunjang@gmail.com
│   │   ├── rickard@kumobits.com
│   │   ├── rik.sedd@gmail.com
│   │   ├── ritvik1392@gmail.com
│   │   ├── riyaazd29@users.noreply.github.com
│   │   ├── rjhilgefort@gmail.com
│   │   ├── rjshrjndrn@gmail.com
│   │   ├── rkfshakti@gmail.com
│   │   ├── rkt.2@hotmail.com
│   │   ├── rmk799@outlook.com
│   │   ├── rmohid@gmail.com
│   │   ├── rmohid@rmohid.dev
│   │   ├── rob@cocodelivery.com
│   │   ├── rob@zolkos.com
│   │   ├── robbert_camps@hotmail.com
│   │   ├── robbyczgw@gmail.com
│   │   ├── robchristiansen13@users.noreply.github.com
│   │   ├── robert.l.mosher@gmail.com
│   │   ├── robertlisowski57@gmail.com
│   │   ├── robertsryan_21@icloud.com
│   │   ├── rod.boev@gmail.com
│   │   ├── rod@nxtlevel.dev
│   │   ├── rodricksz2005@gmail.com
│   │   ├── rodrigo.smscom@gmail.com
│   │   ├── rodrigo@nxtlevelsaas.com
│   │   ├── roger.hanhong@gmail.com
│   │   ├── rohithpariki@gmail.com
│   │   ├── roli@hermes-labs.ai
│   │   ├── ronny@kesuek.de
│   │   ├── royzhrxy-glitch@users.noreply.github.com
│   │   ├── rroveri@nvidia.com
│   │   ├── rsayar@uvic.ca
│   │   ├── rsherman@velocityinteractive.com
│   │   ├── rsk-731@users.noreply.github.com
│   │   ├── rt.cms012@gmail.com
│   │   ├── rudimar@outlook.com
│   │   ├── rudra@telnyx.com
│   │   ├── ruichenzhou@outlook.com
│   │   ├── ruizanthony@users.noreply.github.com
│   │   ├── ruochu88s@users.noreply.github.com
│   │   ├── ruslan.vasylev.vfx@gmail.com
│   │   ├── ryan.kelln@gmail.com
│   │   ├── ryancurrah@gmail.com
│   │   ├── ryanrtrout@gmail.com
│   │   ├── ryantuc@users.noreply.github.com
│   │   ├── s0xn1ck@proton.me
│   │   ├── s@Ss-MacBook-Pro.local
│   │   ├── saforem2@gmail.com
│   │   ├── sahabatheri@gmail.com
│   │   ├── saitama@saitamas-MacBook-Pro.local
│   │   ├── salahxd99@gmail.com
│   │   ├── salch-cred@users.noreply.github.com
│   │   ├── saleh.fekry@gmail.com
│   │   ├── sam@odio.email
│   │   ├── samalone@users.noreply.github.com
│   │   ├── samfp@amazon.com
│   │   ├── samtcam@gmail.com
│   │   ├── sara@lilyb.org
│   │   ├── sasan1200@gmail.com
│   │   ├── sascha.haase@textiletsg.com
│   │   ├── satoshi@local
│   │   ├── schattenan@kagaku.eu
│   │   ├── scottgl@gmail.com
│   │   ├── scross01@gmail.com
│   │   ├── sdevinarayanan@asymbl.com
│   │   ├── seashore.shi@gmail.com
│   │   ├── sebastian@mause.online
│   │   ├── seluvia1@gmail.com
│   │   ├── semabelou@gmail.com
│   │   ├── semirkabir@users.noreply.github.com
│   │   ├── sergey.veys@gmail.com
│   │   ├── sergey0515@users.noreply.github.com
│   │   ├── sergey@3dacademysoftware.com
│   │   ├── seth@rapchat.com
│   │   ├── seze@andrew.cmu.edu
│   │   ├── sgarrand@gmail.com
│   │   ├── shafik8011@gmail.com
│   │   ├── shag@agentmail.to
│   │   ├── shamrock@cypherpunks.to
│   │   ├── shanthan@oneam.ai
│   │   ├── shauneccles@gmail.com
│   │   ├── shaurya@linkup.so
│   │   ├── shellybotmoyer@users.noreply.github.com
│   │   ├── shikanga-hermes@shikanga.co.uk
│   │   ├── shimakaze001@outlook.com
│   │   ├── shiqiming.sqm@taobao.com
│   │   ├── shreyanshjain646@gmail.com
│   │   ├── shtorm@fedosis.ru
│   │   ├── shubhambc09@gmail.com
│   │   ├── shuohw@gmail.com
│   │   ├── shuwen.wu@bytedance.com
│   │   ├── siage@139.com
│   │   ├── siddhartha.joy@gmail.com
│   │   ├── silviomanuel297@gmail.com
│   │   ├── simon@everythingmma.com.au
│   │   ├── simonmmafs@users.noreply.github.com
│   │   ├── simonvanlaak@users.noreply.github.com
│   │   ├── sirotkin_me@transset.ru
│   │   ├── sjq15251852316@gmail.com
│   │   ├── sjungwon03@gmail.com
│   │   ├── skool@doctablade.com
│   │   ├── skywind5487@gmail.com
│   │   ├── sofianekal95@gmail.com
│   │   ├── soheil.fakour@gmail.com
│   │   ├── soliva.johnpaul@icloud.com
│   │   ├── solivajp@gmail.com
│   │   ├── songotenukraine@gmail.com
│   │   ├── sophia@hermes.local
│   │   ├── sora.bluesky.dev@gmail.com
│   │   ├── sorenisanerd@gmail.com
│   │   ├── sosxradar@gmail.com
│   │   ├── soundbrokaz@kakao.com
│   │   ├── southpawinmusic@gmail.com
│   │   ├── spark@channel.inc
│   │   ├── spfcraze@users.noreply.github.com
│   │   ├── sri.atmakur@gmail.com
│   │   ├── ssahaun19@gmail.com
│   │   ├── ssep4u@gmail.com
│   │   ├── sswdarius@gmail.com
│   │   ├── stanislav@local
│   │   ├── stef.anastasiou@protonmail.ch
│   │   ├── stefan@noble-pro.com
│   │   ├── stephenlopez2030@gmail.com
│   │   ├── steve.darlow@gmail.com
│   │   ├── steve@cuppett.com
│   │   ├── steveahlstrom@gmail.com
│   │   ├── stevehsu0524.ttlc@gmail.com
│   │   ├── stocki.lukasz@gmail.com
│   │   ├── stoltemberg@users.noreply.github.com
│   │   ├── strnadchristopher@gmail.com
│   │   ├── subhoya@gmail.com
│   │   ├── sudhirpatil@users.noreply.github.com
│   │   ├── sun.guoen0@gmail.com
│   │   ├── sungwook0115.kim@gmail.com
│   │   ├── sunsky.lau@gmail.com
│   │   ├── suntech-wang@users.noreply.github.com
│   │   ├── suparious@users.noreply.github.com
│   │   ├── suphi@mutatismutandis.co
│   │   ├── supotato-ipj@users.noreply.github.com
│   │   ├── support@captureclient.net
│   │   ├── suroy@qq.com
│   │   ├── switchstatement@gmail.com
│   │   ├── sy0u1ti@users.noreply.github.com
│   │   ├── sylbae@users.noreply.github.com
│   │   ├── szsyyk@163.com
│   │   ├── szzhoujiarui@users.noreply.github.com
│   │   ├── tadeksasnal@gmail.com
│   │   ├── takealook97@naver.com
│   │   ├── takumisatojpn@gmail.com
│   │   ├── talmoredder@gmail.com
│   │   ├── taneli.mielikainen@iki.fi
│   │   ├── tangyi@DESKTOP-2U4MD8Q
│   │   ├── tantella@gmail.com
│   │   ├── tarek.belkahia@gmail.com
│   │   ├── tarkil@gmail.com
│   │   ├── tars@users.noreply.github.com
│   │   ├── tartakovsky.steven@gmail.com
│   │   ├── taxbax@gmail.com
│   │   ├── tbsonline@protonmail.com
│   │   ├── teakesmail@yahoo.com
│   │   ├── team@williepeacock.com
│   │   ├── teamster22@users.noreply.github.com
│   │   ├── teddychenfeiyang@gmail.com
│   │   ├── teknium1@users.noreply.github.com
│   │   ├── teonexcore@gmail.com
│   │   ├── texasich@users.noreply.github.com
│   │   ├── the3asic@users.noreply.github.com
│   │   ├── theapoapostolov@gmail.com
│   │   ├── themadsilversurfer@gmail.com
│   │   ├── thenabbu@users.noreply.github.com
│   │   ├── theone139344@users.noreply.github.com
│   │   ├── theunathi@gmail.com
│   │   ├── thiago@zhu.dev
│   │   ├── thinkboutme@protonmail.com
│   │   ├── thomasbekkers@Thomass-Mac-mini-2.local
│   │   ├── tiberiud99@gmail.com
│   │   ├── tikkanadityajyothi@gmail.com
│   │   ├── tim@growthpath.com.au
│   │   ├── tim@timkaufmann.de
│   │   ├── tky.juani@gmail.com
│   │   ├── tl2493@columbia.edu
│   │   ├── toannhu.dev@gmail.com
│   │   ├── tobenwarrior@users.noreply.github.com
│   │   ├── tobiassafaie@MacBook-Air-von-Tobias-3.local
│   │   ├── tom.mulkins@gmail.com
│   │   ├── tom@clientspike.com
│   │   ├── tom@spoct.com
│   │   ├── tomatosimple1104@gmail.com
│   │   ├── tomoya161008@icloud.com
│   │   ├── tong.xd@outlook.com
│   │   ├── tony@aiowa.dev
│   │   ├── topazd2@gmail.com
│   │   ├── toprakeker@users.noreply.github.com
│   │   ├── trading-monitoring@localhost
│   │   ├── tranquil-flow@users.noreply.github.com
│   │   ├── travisjstockton@gmail.com
│   │   ├── trayhartred@gmail.com
│   │   ├── trkim@vms-solutions.com
│   │   ├── tron@chriswykel.com
│   │   ├── troy.rowe@re-source.au
│   │   ├── tsungyuan.hung@gmail.com
│   │   ├── tudor.pastor@glencore.com
│   │   ├── tugrulgunr@gmail.com
│   │   ├── turgut.kural@gmail.com
│   │   ├── turingcat@gmail.com
│   │   ├── tusharanshu18@gmail.com
│   │   ├── tutan0558@users.noreply.github.com
│   │   ├── tutors1997@outlook.com
│   │   ├── tymrabchuk@gmail.com
│   │   ├── udjin79@gmail.com
│   │   ├── ugo.enyioha@outlook.com
│   │   ├── ulises.millanguerrero@gmail.com
│   │   ├── ulysse.trin@hotmail.fr
│   │   ├── umit.ediz@hotmail.com
│   │   ├── unashamed366@gmail.com
│   │   ├── universeszym@mail.ustc.edu.cn
│   │   ├── unixwzrd.register@mac.com
│   │   ├── uperLu@users.noreply.github.com
│   │   ├── upicat@users.noreply.github.com
│   │   ├── uplink.punks-1k@icloud.com
│   │   ├── user55596@protonmail.com
│   │   ├── uttkarsh26@gmail.com
│   │   ├── vadelma-agent@users.noreply.github.com
│   │   ├── vadelma@agenttiklubi.org
│   │   ├── vadim984@gmail.com
│   │   ├── vaibhavdahiya28@gmail.com
│   │   ├── vaibhavs362@gmail.com
│   │   ├── valda68k@gmail.com
│   │   ├── valerdoskin@users.noreply.github.com
│   │   ├── vanni.axel@gmail.com
│   │   ├── vanshgilhotra8885@gmail.com
│   │   ├── varora1406@gmail.com
│   │   ├── vatevstoil@gmail.com
│   │   ├── vectorcontext@outlook.com
│   │   ├── veeman961@gmail.com
│   │   ├── venkatbalaji2004@gmail.com
│   │   ├── veryverybigdog@gmail.com
│   │   ├── vibecoder@example.com
│   │   ├── victor@nousresearch.com
│   │   ├── victornogu80@gmail.com
│   │   ├── victoronwuanaku@gmail.com
│   │   ├── vignesh@openai.com
│   │   ├── vikyw89@gmail.com
│   │   ├── vinayshah2006@gmail.com
│   │   ├── vinoth12940@users.noreply.github.com
│   │   ├── virat.dot@gmail.com
│   │   ├── viteballoons@gmail.com
│   │   ├── vitor@vitorcepedalopes.com
│   │   ├── vittoria3103.123@gmail.com
│   │   ├── vjpixel@users.noreply.github.com
│   │   ├── volleyballlive@googlemail.com
│   │   ├── voodoo-pixels@Mac.localdomain
│   │   ├── vovik-assistant@proton.me
│   │   ├── vyr.agent@vyrgs.com
│   │   ├── vyre@ishanparihar.com
│   │   ├── waldo@minicat.local
│   │   ├── wangs.coder@gmail.com
│   │   ├── wangtao@wangtaodeMacBook-Pro.local
│   │   ├── wangtaotaotao95@gmail.com
│   │   ├── wangxac8@vip.qq.com
│   │   ├── wangyunyou@leoao.com
│   │   ├── wansui@bilibili.com
│   │   ├── wayne1992127@gmail.com
│   │   ├── webtecnica@gmail.com
│   │   ├── webtecnica@users.noreply.github.com
│   │   ├── weddle@gmail.com
│   │   ├── weishao0524@gmail.com
│   │   ├── wen0531@gmail.com
│   │   ├── wenzel.james.r@gmail.com
│   │   ├── wernerhp@users.noreply.github.com
│   │   ├── whisky0809@users.noreply.github.com
│   │   ├── whyyagswhy@users.noreply.github.com
│   │   ├── wilgefortz@gmail.com
│   │   ├── will@startupbros.com
│   │   ├── willfrombr@Willians-MacBook-Pro.local
│   │   ├── william.reed@acquia.com
│   │   ├── williamchastain2005@gmail.com
│   │   ├── wingkwong.code@gmail.com
│   │   ├── wjsrjsdn12@gmail.com
│   │   ├── wrjie@msn.cn
│   │   ├── wubu.bounty.hunter@users.noreply.github.com
│   │   ├── wyf9661@hotmail.com
│   │   ├── wykim777@naver.com
│   │   ├── wyz0707@proton.me
│   │   ├── xaydinoktay@gmail.com
│   │   ├── xiajiahang@weyland-x.com
│   │   ├── xiaoyaner0201@users.noreply.github.com
│   │   ├── xiehong@xinjikang.cn
│   │   ├── xingkai98@126.com
│   │   ├── xinyixu26@gmail.com
│   │   ├── xinyu@starfie1d.top
│   │   ├── xiongyue_hnu@163.com
│   │   ├── xqdwww@qq.com
│   │   ├── xrwang8@gmail.com
│   │   ├── xuezhao@gmail.com
│   │   ├── xunjin.zheng@outlook.com
│   │   ├── xwlyy1991@163.com
│   │   ├── xy952666680@users.noreply.github.com
│   │   ├── xys159753@gmail.com
│   │   ├── xz-dev@users.noreply.github.com
│   │   ├── yaandere200@gmail.com
│   │   ├── yagna@nousresearch.com
│   │   ├── yagnavudathu@gmail.com
│   │   ├── yahuoking@gmail.com
│   │   ├── yangjin80@gmail.com
│   │   ├── yangjin@yangjindeMacBook-Pro.local
│   │   ├── yapache@gmail.com
│   │   ├── ycl_pj@163.com
│   │   ├── ycy1990@gmail.com
│   │   ├── yemi@lagosinternationalmarket.com
│   │   ├── yflmq001@users.noreply.github.com
│   │   ├── yigongsyl@gmail.com
│   │   ├── yingwaizhiying@gmail.com
│   │   ├── yinz7032@gmail.com
│   │   ├── yiyangchaishu@gmail.com
│   │   ├── yj2761@nyu.edu
│   │   ├── yl.tilly.everhome@gmail.com
│   │   ├── yongliabc888@gmail.com
│   │   ├── yozamono@gmail.com
│   │   ├── yu_zhengbo@foxmail.com
│   │   ├── yubingz@users.noreply.github.com
│   │   ├── yukinomon@users.noreply.github.com
│   │   ├── yunke98888@gmail.com
│   │   ├── yuntianqing@yahoo.com
│   │   ├── yunze7373@users.noreply.github.com
│   │   ├── yuri@sparkroad.com
│   │   ├── yuvalfis@users.noreply.github.com
│   │   ├── yuyigeng97@gmail.com
│   │   ├── yuzilong.leif@gmail.com
│   │   ├── ywatanabe@scitex.ai
│   │   ├── yy28@vip.sina.com
│   │   ├── z23@users.noreply.github.com
│   │   ├── zabih.mosafer@gmail.com
│   │   ├── zane.chee.2023@scis.smu.edu.sg
│   │   ├── zanzipanzi@gmail.com
│   │   ├── zaze-oO@users.noreply.github.com
│   │   ├── zcj1122@example.com
│   │   ├── zehuaw@mit.edu
│   │   ├── zengzheqing@users.noreply.github.com
│   │   ├── zgpeng2002@163.com
│   │   ├── zgqjava@gmail.com
│   │   ├── zgzczzw@users.noreply.github.com
│   │   ├── zhangcw1989@gmail.com
│   │   ├── zhangk1985@gmail.com
│   │   ├── zhangyingliang@outlook.com
│   │   ├── zhangyswx@163.com
│   │   ├── zhaomengfan44@sina.com
│   │   ├── zhjay@stu.xjtu.edu.cn
│   │   ├── zhongshengyuan@tju.edu.cn
│   │   ├── zhou.he3@xydigit.com
│   │   ├── zhouou6@gmail.com
│   │   ├── zhouou6@users.noreply.github.com
│   │   ├── zhu2mu@qq.com
│   │   ├── zhunyunjiang@gmail.com
│   │   ├── zihaofeng2001@gmail.com
│   │   ├── zkgit.substance129@passmail.com
│   │   ├── zohuyhieuzo03@gmail.com
│   │   ├── zombopanda@gmail.com
│   │   ├── zqw3719222@163.com
│   │   ├── zsoltfehervari@gmx.com
│   │   ├── zsulthan9@gmail.com
│   │   ├── zzragida@gmail.com
│   │   └── {ID}+{username}@users.noreply.github.com
│   ├── README.md
│   └── reattributed.tsv
├── cron/   # 38 files, 1 dirs
│   ├── scripts/   # 4 files
│   │   ├── __init__.py
│   │   ├── classify_items.py
│   │   ├── feeds_poll.py
│   │   └── prd_forms_sync.py
│   ├── AGENTS.md
│   ├── __init__.py
│   ├── blueprint_catalog.py
│   ├── bot_chat_delivery.py
│   ├── constants.py
│   ├── delivery_queue.py
│   ├── env_settings.py
│   ├── executions.py
│   ├── incidents.py
│   ├── job_definition.py
│   ├── jobs.py
│   ├── lifecycle_guard.py
│   ├── monitor.py
│   ├── notepad.py
│   ├── occurrences.py
│   ├── quota_hold.py
│   ├── scheduler.py
│   ├── scheduler_delivery.py
│   ├── scheduler_detached_worker.py
│   ├── scheduler_diagnostics.py
│   ├── scheduler_failure_copy.py
│   ├── scheduler_ownership.py
│   ├── scheduler_preflight.py
│   ├── scheduler_prompt.py
│   ├── scheduler_provider.py
│   ├── scheduler_script.py
│   ├── scheduler_thread.py
│   ├── scheduler_tick.py
│   ├── scheduler_worker_env.py
│   ├── scheduler_worker_failure.py
│   ├── suggestion_catalog.py
│   ├── suggestions.py
│   ├── unreachable_retry.py
│   └── worker_bootstrap.py
├── docker/   # 21 files, 2 dirs
│   ├── cont-init.d/   # 2 files
│   │   ├── 015-supervise-perms
│   │   └── 02-reconcile-profiles
│   ├── s6-rc.d/   # 9 files, 3 dirs
│   │   ├── dashboard/   # 4 files, 1 dirs
│   │   │   ├── dependencies.d/   # 1 files
│   │   │   │   └── base
│   │   │   ├── finish
│   │   │   ├── run
│   │   │   └── type
│   │   ├── main-hermes/   # 3 files, 1 dirs
│   │   │   ├── dependencies.d/   # 1 files
│   │   │   │   └── base
│   │   │   ├── run
│   │   │   └── type
│   │   └── user/   # 2 files, 1 dirs
│   │       └── contents.d/   # 2 files
│   │           ├── dashboard
│   │           └── main-hermes
│   ├── SOUL.md
│   ├── build_agent.py
│   ├── entrypoint-dispatch.sh
│   ├── entrypoint.sh
│   ├── hermes-exec-shim.sh
│   ├── main-wrapper.sh
│   ├── sandbox-desktop-smoke.sh
│   ├── sandbox-desktop.Dockerfile
│   ├── stage2-hook.sh
│   └── tini-shim.sh
├── docs/   # 2 files
│   ├── leads-inbox-plan.md
│   └── premium-features-plan.md
├── evals/   # 214 files, 33 dirs
│   ├── botmode-dm-delivery/   # 5 files
│   │   ├── README.md
│   │   ├── exception-tick.py
│   │   ├── mock-trigger.patch
│   │   ├── probe-cron-root.spec.ts
│   │   └── probe-dm-delivery.spec.ts
│   ├── botmode-dm-matrix/   # 3 files
│   │   ├── README.md
│   │   ├── mock-trigger.patch
│   │   └── probe-dm-matrix.spec.ts
│   ├── browser_use/   # 9 files, 2 dirs
│   │   ├── results/   # 1 files
│   │   │   └── .gitignore
│   │   ├── tasks/   # 2 files
│   │   │   ├── easy.json
│   │   │   └── hard.json
│   │   ├── README.md
│   │   ├── benchmark_browser_eval.py
│   │   ├── orchestrate.py
│   │   ├── orchestrate_cloud.py
│   │   ├── report.py
│   │   └── single_run.py
│   ├── codebase_navigability/   # 6 files
│   │   ├── README.md
│   │   ├── __init__.py
│   │   ├── bench.py
│   │   ├── lookup_sim.py
│   │   ├── runtime_bench.py
│   │   └── static_metrics.py
│   ├── codex_echo/   # 3 files
│   │   ├── README.md
│   │   ├── fixture_server.py
│   │   └── probe.py
│   ├── compaction/   # 25 files, 2 dirs
│   │   ├── results/   # 12 files, 2 dirs
│   │   │   ├── codex-arm-2026-08-15/   # 4 files
│   │   │   │   ├── acp.json
│   │   │   │   ├── gui.json
│   │   │   │   ├── prmerge.json
│   │   │   │   └── sweep.json
│   │   │   ├── jev-cycles-2026-09-19/   # 6 files
│   │   │   │   ├── cycles-afff57-500k.json
│   │   │   │   ├── cycles-prreview-160k.json
│   │   │   │   ├── cycles-prreview-500k.json
│   │   │   │   ├── cycles-sigsegv-160k.json
│   │   │   │   ├── cycles-sigsegv-500k.json
│   │   │   │   └── cycles-sysprompt-500k.json
│   │   │   ├── SCORECARD-2026-08-15.md
│   │   │   └── SCORECARD-2026-09-19-jev.md
│   │   ├── scripts/   # 6 files
│   │   │   ├── build_html_report.py
│   │   │   ├── codex_arm.py
│   │   │   ├── jev_cycles.py
│   │   │   ├── jev_cycles_report.py
│   │   │   ├── reconstruct_lineage.py
│   │   │   └── replay_lineage.py
│   │   ├── README.md
│   │   ├── fixtures.py
│   │   ├── jev_arm.py
│   │   ├── policies.py
│   │   ├── report.py
│   │   ├── runner.py
│   │   └── test_region_scoping.py
│   ├── core_tool_deferral/   # 7 files, 1 dirs
│   │   ├── results/   # 2 files
│   │   │   ├── .gitignore
│   │   │   └── SUMMARY.md
│   │   ├── README.md
│   │   ├── orchestrator.py
│   │   ├── report.py
│   │   ├── tasks.py
│   │   └── worker.py
│   ├── dashboard_auth/   # 1 files
│   │   └── refresh_singleflight_live_e2e.py
│   ├── delegation_group_schema/   # 2 files
│   │   ├── README.md
│   │   └── probe.py
│   ├── desktop-pane-fixture/   # 2 files
│   │   ├── README.md
│   │   └── vitest.config.mts
│   ├── desktop_bug_campaign/   # 25 files, 1 dirs
│   │   ├── thread-scroll/   # 5 files
│   │   │   ├── README.md
│   │   │   ├── fixture.html
│   │   │   ├── fixture.tsx
│   │   │   ├── ownership-probe.mjs
│   │   │   └── probe.mjs
│   │   ├── async-report-README.md
│   │   ├── async-report-live.mjs
│   │   ├── async-report-probe.html
│   │   ├── async-report-probe.tsx
│   │   ├── async-report-producer.py
│   │   ├── async-report-vite.mjs
│   │   ├── history_live.py
│   │   ├── hooks_live.py
│   │   ├── leases_live.py
│   │   ├── linux_launcher_probe.py
│   │   ├── markdown-README.md
│   │   ├── markdown-producer.py
│   │   ├── native_ready_probe.mjs
│   │   ├── navigation-markdown-README.md
│   │   ├── navigation-markdown-live.mjs
│   │   ├── navigation-markdown-probe.html
│   │   ├── navigation-markdown-probe.tsx
│   │   ├── navigation-vite.mjs
│   │   ├── persistence_live.py
│   │   └── rebuild_observer.py
│   ├── desktop_mcp_oauth/   # 3 files
│   │   ├── README.md
│   │   ├── backend_http_fixture.py
│   │   └── renderer_lifecycle.mjs
│   ├── gateway/   # 2 files
│   │   ├── session_time_persistence_ab.py
│   │   └── session_time_persistence_controls.py
│   ├── gateway_completion/   # 2 files
│   │   ├── README.md
│   │   └── delivery_lifecycle.py
│   ├── gateway_failure_ownership/   # 3 files
│   │   ├── README.md
│   │   ├── foreign_writer.py
│   │   └── probe.py
│   ├── gateway_status_render/   # 1 files
│   │   └── iteration_ceiling_ab.py
│   ├── liveness/   # 1 files
│   │   └── ws_orphan_reconnect.py
│   ├── native_compaction/   # 1 files
│   │   └── ab_checkpoint_preflight.py
│   ├── openrouter_pkce_ab/   # 1 files
│   │   └── harness.py
│   ├── postmortem/   # 34 files, 4 dirs
│   │   ├── forensics/   # 8 files
│   │   │   ├── __init__.py
│   │   │   ├── common.py
│   │   │   ├── delegation.py
│   │   │   ├── goal_loop.py
│   │   │   ├── logcalls.py
│   │   │   ├── rework.py
│   │   │   ├── tokens.py
│   │   │   └── tools.py
│   │   ├── live_ab/   # 10 files
│   │   │   ├── __init__.py
│   │   │   ├── auth_stampede.py
│   │   │   ├── batch_failure_notice.py
│   │   │   ├── cache_concurrency_probe.py
│   │   │   ├── cache_prefix_live.py
│   │   │   ├── cache_prefix_wire.py
│   │   │   ├── goal_judge_wait.py
│   │   │   ├── hardline_scanner_matrix.py
│   │   │   ├── nested_delegate_deadline.py
│   │   │   └── subagent_context_cap.py
│   │   ├── review_probes/   # 11 files
│   │   │   ├── __init__.py
│   │   │   ├── cache_estimator_probe.py
│   │   │   ├── context_cap_probe.py
│   │   │   ├── credential_identity_probe.py
│   │   │   ├── deadline_probe.py
│   │   │   ├── finalizer_schedule_probe.py
│   │   │   ├── goal_repaste_probe.py
│   │   │   ├── goal_scope_probe.py
│   │   │   ├── notice_delivery_probe.py
│   │   │   ├── rewrite_hint_probe.py
│   │   │   └── scanner_bypass_probe.py
│   │   ├── tests/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── test_postmortem_harness.py
│   │   ├── README.md
│   │   ├── __init__.py
│   │   └── run.py
│   ├── prompt_footprint/   # 1 files
│   │   └── property_guidance.py
│   ├── provider_fallback/   # 3 files
│   │   ├── probe_104120.py
│   │   ├── probe_104260.py
│   │   └── probe_104360.py
│   ├── provider_wire/   # 3 files
│   │   ├── issue_103944.py
│   │   ├── issue_104282.py
│   │   └── issue_104359.py
│   ├── providers/   # 1 files
│   │   └── reasoning_shapes.py
│   ├── readtool/   # 7 files, 1 dirs
│   │   ├── results/   # 2 files
│   │   │   ├── .gitignore
│   │   │   └── SUMMARY.md
│   │   ├── README.md
│   │   ├── fixtures.py
│   │   ├── report.py
│   │   ├── runner.py
│   │   └── tasks.py
│   ├── session_search_schema/   # 8 files, 1 dirs
│   │   ├── results/   # 3 files, 1 dirs
│   │   │   └── pr95570/   # 3 files
│   │   │       ├── openai_gpt-5.6-luna.jsonl
│   │   │       ├── openai_gpt-5.6-terra.jsonl
│   │   │       └── qwen_qwen3-coder-30b-a3b-instruct.jsonl
│   │   ├── README.md
│   │   ├── fixtures.py
│   │   ├── report.py
│   │   ├── runner.py
│   │   └── tasks.py
│   ├── subagent_process_handoff/   # 1 files
│   │   └── stress_handoff_live.py
│   ├── token_accounting/   # 4 files
│   │   ├── ab_image_cost_calibration.py
│   │   ├── display_provenance.py
│   │   ├── replay_gates.py
│   │   └── worktree_prompt_prefix.py
│   ├── tool_search/   # 7 files
│   │   ├── README.md
│   │   ├── analyze_livetest.py
│   │   ├── tool_search_livetest.py
│   │   ├── tool_search_livetest2.py
│   │   ├── tool_search_livetest_ue.py
│   │   ├── tool_search_livetest_ue_disc.py
│   │   └── tool_search_livetest_ue_hard.py
│   ├── toolperf_abeval/   # 3 files
│   │   ├── README.md
│   │   ├── ab_eval.py
│   │   └── run_all.sh
│   ├── update_pipeline/   # 2 files
│   │   ├── interrupted_pull_ab.sh
│   │   └── post_swap_handoff_ab.sh
│   ├── update_streaming/   # 2 files
│   │   ├── live_output.py
│   │   └── watchdog.ps1
│   ├── webhook_auth/   # 1 files
│   │   └── standard_webhooks_ab.py
│   ├── __init__.py
│   ├── acp_empty_session_wire.py
│   ├── anthropic_proxy_thinking_replay.py
│   ├── api_delegation_http_probe.py
│   ├── api_delegation_sync_probe.py
│   ├── approval_deny_dispatch.py
│   ├── auth_pool_controls.py
│   ├── auxiliary_resource_exhausted.py
│   ├── cli_deferred_notice.py
│   ├── cli_fallback_add_picker_error.py
│   ├── codex_masked_replay_review.py
│   ├── completion_backlog_probe.py
│   ├── cron_error_diagnostics.py
│   ├── cron_timeout_fork_race.py
│   ├── delivery_flood_wire.py
│   ├── desktop-reap-clock-pressure.cjs
│   ├── fanout_resource_bench.py
│   ├── gemini_type_array_probe.py
│   ├── goal_command_parity.py
│   ├── heartbeat_idle_wire.py
│   ├── kanban_graph_identity.py
│   ├── kanban_pr_acceptance_live.py
│   ├── kanban_scope_probe.py
│   ├── key_cmd_picker_live.py
│   ├── mcp_device_flow.py
│   ├── output_caps_local_capture.py
│   ├── output_caps_scope.md
│   ├── output_caps_surfaces.py
│   ├── process_result_receipt_probe.py
│   ├── session_snapshot_removal.py
│   ├── slack_stream_wire_contract.py
│   ├── update_check_ssh_pty.py
│   ├── update_obligation_identity.py
│   ├── update_unit_client_budget.py
│   └── vault_fill_live_e2e.py
├── gateway/   # 180 files, 4 dirs
│   ├── assets/   # 2 files
│   │   ├── status_phrases.yaml
│   │   └── telegram-botfather-threads-settings.jpg
│   ├── builtin_hooks/   # 1 files
│   │   └── __init__.py
│   ├── platforms/   # 43 files, 1 dirs
│   │   ├── qqbot/   # 8 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── chunked_upload.py
│   │   │   ├── constants.py
│   │   │   ├── crypto.py
│   │   │   ├── keyboards.py
│   │   │   ├── onboard.py
│   │   │   └── utils.py
│   │   ├── ADDING_A_PLATFORM.md
│   │   ├── __init__.py
│   │   ├── _http_client_limits.py
│   │   ├── _shared.py
│   │   ├── access_policy_mixin.py
│   │   ├── api_server.py
│   │   ├── api_server_memory_sessions.py
│   │   ├── api_server_openai_routes.py
│   │   ├── api_server_room_dispatch.py
│   │   ├── api_server_room_grants.py
│   │   ├── api_server_run_idempotency.py
│   │   ├── api_server_runs.py
│   │   ├── api_server_turn_boundary.py
│   │   ├── base.py
│   │   ├── base_exec_approval.py
│   │   ├── bluebubbles.py
│   │   ├── event.py
│   │   ├── helpers.py
│   │   ├── media_cache.py
│   │   ├── msgraph_webhook.py
│   │   ├── shared_ingress.py
│   │   ├── signal.py
│   │   ├── signal_format.py
│   │   ├── signal_rate_limit.py
│   │   ├── tcp_site.py
│   │   ├── webhook.py
│   │   ├── webhook_coalesce.py
│   │   ├── webhook_filters.py
│   │   ├── weixin.py
│   │   ├── whatsapp_cloud.py
│   │   ├── whatsapp_common.py
│   │   ├── yuanbao.py
│   │   ├── yuanbao_media.py
│   │   ├── yuanbao_proto.py
│   │   └── yuanbao_sticker.py
│   ├── relay/   # 9 files
│   │   ├── __init__.py
│   │   ├── adapter.py
│   │   ├── auth.py
│   │   ├── command_manifest.py
│   │   ├── descriptor.py
│   │   ├── egress.py
│   │   ├── media.py
│   │   ├── transport.py
│   │   └── ws_transport.py
│   ├── AGENTS.md
│   ├── __init__.py
│   ├── agent_cache_pressure.py
│   ├── authz_mixin.py
│   ├── bot_loop_guard.py
│   ├── browser_control_artifacts.py
│   ├── browser_control_broker.py
│   ├── cgroup_cleanup.py
│   ├── channel_directory.py
│   ├── code_skew.py
│   ├── config.py
│   ├── config_env.py
│   ├── config_loader.py
│   ├── control_socket.py
│   ├── cwd_placeholder.py
│   ├── dead_targets.py
│   ├── delivery.py
│   ├── delivery_ledger.py
│   ├── disk_status.py
│   ├── display_config.py
│   ├── drain_control.py
│   ├── hooks.py
│   ├── host_attach.py
│   ├── host_rendezvous.py
│   ├── host_topology.py
│   ├── hosted_room_discussion.py
│   ├── hosted_room_driver.py
│   ├── hosted_room_execution_policy.py
│   ├── hosted_room_links.py
│   ├── hosted_room_peer.py
│   ├── hosted_room_policy_checkpoint.py
│   ├── hosted_room_replicas.py
│   ├── hosted_rooms.py
│   ├── hosted_rooms_common.py
│   ├── hosted_rooms_legacy_import.py
│   ├── kanban_watchers.py
│   ├── kanban_watchers_common.py
│   ├── kanban_watchers_dispatcher.py
│   ├── kanban_watchers_notifier.py
│   ├── lifecycle_ledger.py
│   ├── media_fetch.py
│   ├── media_policy.py
│   ├── media_repair.py
│   ├── memory_monitor.py
│   ├── memory_status.py
│   ├── message_timestamps.py
│   ├── mirror.py
│   ├── pairing.py
│   ├── platform_registry.py
│   ├── profile_routing.py
│   ├── readiness.py
│   ├── response_filters.py
│   ├── restart.py
│   ├── restart_loop_guard.py
│   ├── rich_sent_store.py
│   ├── run.py
│   ├── run_adapters.py
│   ├── run_agent_cache.py
│   ├── run_busy.py
│   ├── run_common.py
│   ├── run_config_loaders.py
│   ├── run_delivery_queue_watch.py
│   ├── run_goals.py
│   ├── run_heartbeat_acceptance.py
│   ├── run_heartbeat_restore.py
│   ├── run_idle_gates.py
│   ├── run_inbound.py
│   ├── run_inbound_unauthorized.py
│   ├── run_notifications.py
│   ├── run_plugin_rewire.py
│   ├── run_profile_reconcile.py
│   ├── run_shutdown.py
│   ├── run_startup.py
│   ├── run_topics.py
│   ├── run_turn.py
│   ├── run_turn_followup_ack.py
│   ├── run_turn_runner.py
│   ├── run_turn_runner_approval_settle.py
│   ├── run_turn_runner_clarify_delivery.py
│   ├── run_voice.py
│   ├── run_watchers.py
│   ├── runtime_footer.py
│   ├── scale_to_zero.py
│   ├── session.py
│   ├── session_context.py
│   ├── session_db_recovery.py
│   ├── session_identity.py
│   ├── session_lifecycle.py
│   ├── session_persistence.py
│   ├── session_prompt_pin.py
│   ├── session_recovery.py
│   ├── session_stall.py
│   ├── session_state.py
│   ├── session_transcript.py
│   ├── shutdown_flush.py
│   ├── shutdown_forensics.py
│   ├── shutdown_watchdog.py
│   ├── slash_access.py
│   ├── slash_commands.py
│   ├── slash_commands_branch_thread.py
│   ├── slash_commands_goals.py
│   ├── slash_commands_login.py
│   ├── slash_commands_model.py
│   ├── slash_commands_prds.py
│   ├── slash_commands_session.py
│   ├── slash_commands_status.py
│   ├── status.py
│   ├── status_phrases.py
│   ├── sticker_cache.py
│   ├── stream_consumer.py
│   ├── stream_consumer_fallback.py
│   ├── stream_consumer_fences.py
│   ├── stream_consumer_think.py
│   ├── stream_consumer_transport.py
│   ├── stream_dispatch.py
│   ├── stream_events.py
│   ├── streaming_tts_consumer.py
│   ├── systemd_notify.py
│   ├── systemd_stop_mark.py
│   ├── turn_context.py
│   ├── turn_executor.py
│   ├── turn_lease.py
│   ├── wake.py
│   ├── warning_notifications.py
│   └── whatsapp_identity.py
├── hermes_cli/   # 657 files, 6 dirs
│   ├── dashboard_auth/   # 15 files
│   │   ├── __init__.py
│   │   ├── audit.py
│   │   ├── base.py
│   │   ├── cookies.py
│   │   ├── login_page.py
│   │   ├── middleware.py
│   │   ├── native_flow.py
│   │   ├── prefix.py
│   │   ├── public_paths.py
│   │   ├── refresh_singleflight.py
│   │   ├── registry.py
│   │   ├── request_utils.py
│   │   ├── routes.py
│   │   ├── token_auth.py
│   │   └── ws_tickets.py
│   ├── local_runtime/   # 19 files
│   │   ├── __init__.py
│   │   ├── binaries.py
│   │   ├── bootstrap.py
│   │   ├── capabilities.py
│   │   ├── catalog.json
│   │   ├── catalog.py
│   │   ├── context_policy.py
│   │   ├── detect.py
│   │   ├── endpoint.py
│   │   ├── estimator.py
│   │   ├── gguf.py
│   │   ├── growth.py
│   │   ├── hardware.py
│   │   ├── hf_browse.py
│   │   ├── load_progress.py
│   │   ├── presets.py
│   │   ├── processes.py
│   │   ├── recovery.py
│   │   └── supervisor.py
│   ├── observability/   # 29 files, 1 dirs
│   │   ├── schemas/   # 3 files
│   │   │   ├── hermes.shared_metrics.v1.schema.json
│   │   │   ├── hermes.shared_metrics.v2.schema.json
│   │   │   └── hermes.shared_metrics.v3.schema.json
│   │   ├── __init__.py
│   │   ├── relay_shared_metrics.py
│   │   ├── shared_metrics.py
│   │   ├── shared_metrics_catalog.py
│   │   ├── shared_metrics_consent.py
│   │   ├── shared_metrics_contract.py
│   │   ├── shared_metrics_desktop.py
│   │   ├── shared_metrics_disabled.py
│   │   ├── shared_metrics_efficiency.py
│   │   ├── shared_metrics_engagement.py
│   │   ├── shared_metrics_events.py
│   │   ├── shared_metrics_fields.py
│   │   ├── shared_metrics_gateway.py
│   │   ├── shared_metrics_harness.py
│   │   ├── shared_metrics_install.py
│   │   ├── shared_metrics_loop.py
│   │   ├── shared_metrics_model.py
│   │   ├── shared_metrics_process.py
│   │   ├── shared_metrics_send_config.py
│   │   ├── shared_metrics_sender.py
│   │   ├── shared_metrics_setup.py
│   │   ├── shared_metrics_signals.py
│   │   ├── shared_metrics_snapshot.py
│   │   ├── shared_metrics_startup.py
│   │   ├── shared_metrics_subscriber.py
│   │   └── shared_metrics_update.py
│   ├── proxy/   # 8 files, 1 dirs
│   │   ├── adapters/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── base.py
│   │   │   ├── nous_portal.py
│   │   │   └── xai.py
│   │   ├── __init__.py
│   │   ├── cli.py
│   │   ├── server.py
│   │   └── sse_done.py
│   ├── subcommands/   # 65 files
│   │   ├── __init__.py
│   │   ├── _shared.py
│   │   ├── acp.py
│   │   ├── approvals.py
│   │   ├── auth.py
│   │   ├── backup.py
│   │   ├── browser.py
│   │   ├── bundles.py
│   │   ├── checkpoints.py
│   │   ├── claw.py
│   │   ├── codex_runtime.py
│   │   ├── completion.py
│   │   ├── computer_use.py
│   │   ├── computer_use_screen.py
│   │   ├── config.py
│   │   ├── console.py
│   │   ├── cron.py
│   │   ├── curator.py
│   │   ├── dashboard.py
│   │   ├── debug.py
│   │   ├── doctor.py
│   │   ├── dump.py
│   │   ├── egress.py
│   │   ├── fallback.py
│   │   ├── gateway.py
│   │   ├── gui.py
│   │   ├── hooks.py
│   │   ├── import_agent.py
│   │   ├── import_cmd.py
│   │   ├── insights.py
│   │   ├── journey.py
│   │   ├── login.py
│   │   ├── logout.py
│   │   ├── logs.py
│   │   ├── mcp.py
│   │   ├── memory.py
│   │   ├── migrate.py
│   │   ├── moa.py
│   │   ├── model.py
│   │   ├── monitoring.py
│   │   ├── pairing.py
│   │   ├── pause.py
│   │   ├── peer.py
│   │   ├── pets.py
│   │   ├── plugins.py
│   │   ├── profile.py
│   │   ├── prompt_size.py
│   │   ├── secrets.py
│   │   ├── security.py
│   │   ├── sessions.py
│   │   ├── setup.py
│   │   ├── skills.py
│   │   ├── skin.py
│   │   ├── slack.py
│   │   ├── status.py
│   │   ├── sync.py
│   │   ├── tools.py
│   │   ├── uninstall.py
│   │   ├── update.py
│   │   ├── usage.py
│   │   ├── vault.py
│   │   ├── verify.py
│   │   ├── webhook.py
│   │   ├── whatsapp.py
│   │   └── worktree.py
│   ├── web_routers/   # 32 files
│   │   ├── __init__.py
│   │   ├── _common.py
│   │   ├── actions.py
│   │   ├── analytics.py
│   │   ├── audio.py
│   │   ├── billing.py
│   │   ├── chat_workspaces.py
│   │   ├── chat_ws.py
│   │   ├── chat_ws_errors.py
│   │   ├── config_env.py
│   │   ├── cron.py
│   │   ├── dashboard_ui.py
│   │   ├── display.py
│   │   ├── feeds.py
│   │   ├── files.py
│   │   ├── git.py
│   │   ├── goals.py
│   │   ├── leads.py
│   │   ├── local_models.py
│   │   ├── mcp.py
│   │   ├── memory_providers.py
│   │   ├── messaging.py
│   │   ├── models.py
│   │   ├── oauth.py
│   │   ├── ops.py
│   │   ├── prds.py
│   │   ├── profiles.py
│   │   ├── sessions.py
│   │   ├── shared_metrics.py
│   │   ├── skills.py
│   │   ├── status.py
│   │   └── tools.py
│   ├── AGENTS.md
│   ├── __init__.py
│   ├── _early_recovery.py
│   ├── _install_repair.py
│   ├── _launchers.py
│   ├── _old_updater.py
│   ├── _parser.py
│   ├── _scan_venv_blockers.py
│   ├── _secrets_common.py
│   ├── _startup_fast.py
│   ├── _subprocess_compat.py
│   ├── _update_takeover.py
│   ├── active_sessions.py
│   ├── agent_import.py
│   ├── agent_import_sync.py
│   ├── agent_plugins.py
│   ├── anon_auth.py
│   ├── anon_sign_in.py
│   ├── anon_sign_in_cli.py
│   ├── approval_mode.py
│   ├── approval_transport.py
│   ├── approvals_suggest.py
│   ├── approvals_test.py
│   ├── archive_safe.py
│   ├── attachments.py
│   ├── auth.py
│   ├── auth_codex.py
│   ├── auth_codex_browser.py
│   ├── auth_commands.py
│   ├── auth_constants.py
│   ├── auth_device_flow.py
│   ├── auth_error_copy.py
│   ├── auth_minimax.py
│   ├── auth_model_picker.py
│   ├── auth_nous.py
│   ├── auth_oauth_grants.py
│   ├── auth_oauth_pkce_plugin.py
│   ├── auth_openrouter.py
│   ├── auth_plugin_providers.py
│   ├── auth_qwen.py
│   ├── auth_spotify.py
│   ├── auth_xai.py
│   ├── auth_zai_kimi.py
│   ├── azure_detect.py
│   ├── backend_retirement.py
│   ├── backup.py
│   ├── backup_restore.py
│   ├── backup_sqlite.py
│   ├── bang_shell.py
│   ├── banner.py
│   ├── blueprint_cmd.py
│   ├── boot_bootstrap.py
│   ├── browser_connect.py
│   ├── browser_runtime.py
│   ├── build_info.py
│   ├── bundled_app.py
│   ├── bundles.py
│   ├── callbacks.py
│   ├── chat_catalog.py
│   ├── checkpoints.py
│   ├── claw.py
│   ├── cli_agent_setup_mixin.py
│   ├── cli_auto_maintenance.py
│   ├── cli_billing_mixin.py
│   ├── cli_chat_error_copy.py
│   ├── cli_chat_turn_mixin.py
│   ├── cli_commands_mixin.py
│   ├── cli_config_load.py
│   ├── cli_footer_split.py
│   ├── cli_info_mixin.py
│   ├── cli_init_mixin.py
│   ├── cli_loops_mixin.py
│   ├── cli_modal_mixin.py
│   ├── cli_model_switch_mixin.py
│   ├── cli_output.py
│   ├── cli_process_dock.py
│   ├── cli_process_notifications.py
│   ├── cli_render.py
│   ├── cli_session_dock.py
│   ├── cli_session_mixin.py
│   ├── cli_shutdown.py
│   ├── cli_single_query.py
│   ├── cli_status_bar_mixin.py
│   ├── cli_stream_mixin.py
│   ├── cli_subagent_monitor.py
│   ├── cli_terminal_input.py
│   ├── cli_terminal_mixin.py
│   ├── cli_tui_mixin.py
│   ├── cli_tui_runtime_mixin.py
│   ├── cli_unknown_command.py
│   ├── cli_voice_mixin.py
│   ├── clipboard.py
│   ├── codex_models.py
│   ├── codex_runtime_plugin_migration.py
│   ├── codex_runtime_switch.py
│   ├── colors.py
│   ├── commands.py
│   ├── commands_completion.py
│   ├── commands_platforms.py
│   ├── completion.py
│   ├── config.py
│   ├── config_backups.py
│   ├── config_check_diagnostics.py
│   ├── config_defaults.py
│   ├── config_effective.py
│   ├── config_env_routing.py
│   ├── config_home.py
│   ├── config_language.py
│   ├── config_migrations.py
│   ├── config_providers.py
│   ├── config_read_errors.py
│   ├── console_engine.py
│   ├── container_boot.py
│   ├── context_switch_guard.py
│   ├── copilot_auth.py
│   ├── credential_lifecycle.py
│   ├── cron.py
│   ├── curator.py
│   ├── curses_ui.py
│   ├── dashboard_procs.py
│   ├── dashboard_register.py
│   ├── data_cleanup.py
│   ├── data_cleanup_holders.py
│   ├── debug.py
│   ├── default_soul.py
│   ├── desktop_build_lock.py
│   ├── desktop_console.py
│   ├── desktop_update_verify.py
│   ├── diagnostics_upload.py
│   ├── dingtalk_auth.py
│   ├── doctor.py
│   ├── doctor_config.py
│   ├── doctor_connectivity.py
│   ├── doctor_live.py
│   ├── doctor_platform.py
│   ├── doctor_report.py
│   ├── doctor_state.py
│   ├── doctor_tools.py
│   ├── dump.py
│   ├── env_loader.py
│   ├── fallback_cmd.py
│   ├── fallback_config.py
│   ├── feeds.py
│   ├── feeds_cron.py
│   ├── focus_view.py
│   ├── foreign_sessions.py
│   ├── foreign_sessions_browser.py
│   ├── free_tier_bootstrap.py
│   ├── fs_utils.py
│   ├── gateway.py
│   ├── gateway_command_errors.py
│   ├── gateway_enroll.py
│   ├── gateway_launchd.py
│   ├── gateway_migrate.py
│   ├── gateway_migrate_guards.py
│   ├── gateway_multiplex_mode.py
│   ├── gateway_multiplex_s6.py
│   ├── gateway_multiplex_served.py
│   ├── gateway_profile_lifecycle.py
│   ├── gateway_setup_wizard.py
│   ├── gateway_supervised_restart.py
│   ├── gateway_windows.py
│   ├── gateway_windows_legacy.py
│   ├── git_credentials.py
│   ├── github_api.py
│   ├── gitlock.py
│   ├── goal_command.py
│   ├── goal_registry.py
│   ├── goals.py
│   ├── gui_uninstall.py
│   ├── heartbeat.py
│   ├── home_data_layout.py
│   ├── hooks.py
│   ├── image_provenance.py
│   ├── init_command.py
│   ├── input_sanitize.py
│   ├── install_identity.py
│   ├── intake.py
│   ├── inventory.py
│   ├── journey.py
│   ├── kanban.py
│   ├── kanban_boards.py
│   ├── kanban_db.py
│   ├── kanban_db_connect.py
│   ├── kanban_db_dispatch.py
│   ├── kanban_db_graph.py
│   ├── kanban_db_notify.py
│   ├── kanban_db_workspace.py
│   ├── kanban_decompose.py
│   ├── kanban_diagnostics.py
│   ├── kanban_ops.py
│   ├── kanban_output.py
│   ├── kanban_parser.py
│   ├── kanban_pr_acceptance.py
│   ├── kanban_pr_acceptance_store.py
│   ├── kanban_specify.py
│   ├── kanban_swarm.py
│   ├── kanban_transfer.py
│   ├── leads.py
│   ├── lifecycle.py
│   ├── linux_desktop_entry.py
│   ├── logs.py
│   ├── loops.py
│   ├── macos_signing.py
│   ├── macos_tcc_anchor.py
│   ├── main.py
│   ├── main_agent_cmds.py
│   ├── main_dashboard.py
│   ├── main_dep_hints.py
│   ├── main_desktop.py
│   ├── main_install_repair.py
│   ├── main_platform_setup.py
│   ├── main_profile_recovery.py
│   ├── main_provider_setup.py
│   ├── main_tui_launch.py
│   ├── main_web_build.py
│   ├── managed_scope.py
│   ├── managed_uv.py
│   ├── mcp_app_detection.py
│   ├── mcp_catalog.py
│   ├── mcp_config.py
│   ├── mcp_picker.py
│   ├── mcp_security.py
│   ├── mcp_startup.py
│   ├── mem_trim.py
│   ├── memory_oauth.py
│   ├── memory_provider_migration.py
│   ├── memory_setup.py
│   ├── middleware.py
│   ├── migrate.py
│   ├── moa_cmd.py
│   ├── moa_config.py
│   ├── model_catalog.py
│   ├── model_cost_guard.py
│   ├── model_data_policy_guard.py
│   ├── model_normalize.py
│   ├── model_search.py
│   ├── model_selection_guards.py
│   ├── model_setup_flows.py
│   ├── model_setup_flows_azure.py
│   ├── model_setup_flows_bedrock.py
│   ├── model_setup_flows_common.py
│   ├── model_setup_flows_custom.py
│   ├── model_switch.py
│   ├── model_switch_providers.py
│   ├── models.py
│   ├── models_catalog_static.py
│   ├── models_detect.py
│   ├── models_local.py
│   ├── models_pricing.py
│   ├── models_profile_cache.py
│   ├── models_reasoning_caps.py
│   ├── models_validate.py
│   ├── nous_account.py
│   ├── nous_auth_keepalive.py
│   ├── nous_billing.py
│   ├── nous_subscription.py
│   ├── npm_engine.py
│   ├── old_updater_deps.py
│   ├── old_updater_main.py
│   ├── onepassword_secrets_cli.py
│   ├── oneshot.py
│   ├── pairing.py
│   ├── partial_compress.py
│   ├── personality.py
│   ├── pets.py
│   ├── platform_actions.py
│   ├── platforms.py
│   ├── plugin_capabilities.py
│   ├── plugin_catalog.py
│   ├── plugin_catalog_presence.py
│   ├── plugin_compat.py
│   ├── plugin_dev.py
│   ├── plugin_events.py
│   ├── plugin_packs.py
│   ├── plugin_validate.py
│   ├── plugin_validate_core_override.py
│   ├── plugin_validate_desktop.py
│   ├── plugin_validate_locales.py
│   ├── plugins.py
│   ├── plugins_activation.py
│   ├── plugins_activation_live.py
│   ├── plugins_admission.py
│   ├── plugins_cadence.py
│   ├── plugins_cmd.py
│   ├── plugins_cmd_capabilities.py
│   ├── plugins_cmd_catalog.py
│   ├── plugins_cmd_git.py
│   ├── plugins_cmd_install.py
│   ├── plugins_cmd_listing.py
│   ├── plugins_cmd_remove.py
│   ├── plugins_cmd_toggle.py
│   ├── plugins_cmd_update.py
│   ├── plugins_discovery.py
│   ├── plugins_dispatch.py
│   ├── plugins_ledger.py
│   ├── plugins_loader.py
│   ├── plugins_manifest.py
│   ├── plugins_provenance.py
│   ├── plugins_settings.py
│   ├── plugins_state.py
│   ├── plugins_transaction.py
│   ├── plugins_updates.py
│   ├── portal_cli.py
│   ├── post_update.py
│   ├── prd.py
│   ├── prd_command.py
│   ├── prd_drafting.py
│   ├── prd_forms.py
│   ├── prd_pipeline.py
│   ├── prd_store.py
│   ├── prd_triage.py
│   ├── process_identity.py
│   ├── profile_channels.py
│   ├── profile_cmd.py
│   ├── profile_describer.py
│   ├── profile_distribution.py
│   ├── profile_identity.py
│   ├── profile_memory_config.py
│   ├── profiles.py
│   ├── profiles_service_cleanup.py
│   ├── projects_cmd.py
│   ├── projects_db.py
│   ├── prompt_size.py
│   ├── prompt_stash.py
│   ├── provider_catalog.py
│   ├── providers.py
│   ├── proxy_cli.py
│   ├── psutil_android.py
│   ├── pt_input_extras.py
│   ├── pty_bridge.py
│   ├── pty_session.py
│   ├── quiet_single_query.py
│   ├── relaunch.py
│   ├── relay_plugin_cutover.py
│   ├── relay_plugin_migrate.py
│   ├── release_channels.py
│   ├── resource_limits.py
│   ├── route_identity.py
│   ├── runtime_paths.py
│   ├── runtime_provider.py
│   ├── runtime_provider_backends.py
│   ├── runtime_provider_custom.py
│   ├── runtime_state.py
│   ├── sandbox_image_switch.py
│   ├── secret_prompt.py
│   ├── secrets_cli.py
│   ├── security_advisories.py
│   ├── security_audit.py
│   ├── security_audit_startup.py
│   ├── send_cmd.py
│   ├── service_manager.py
│   ├── session_export.py
│   ├── session_export_html.py
│   ├── session_export_md.py
│   ├── session_filters.py
│   ├── session_listing.py
│   ├── session_lost_and_found.py
│   ├── session_recap.py
│   ├── session_recovery.py
│   ├── session_reset_retirement.py
│   ├── session_schema_history.py
│   ├── sessions_cmd.py
│   ├── sessions_cmd_browse.py
│   ├── sessions_cmd_journal_mode.py
│   ├── sessions_cmd_repair_profiles.py
│   ├── sessions_repair_profiles.py
│   ├── setup.py
│   ├── setup_hidden_env.py
│   ├── setup_migration.py
│   ├── setup_platforms.py
│   ├── setup_profile.py
│   ├── setup_quick.py
│   ├── setup_summary.py
│   ├── setup_terminal.py
│   ├── setup_tts.py
│   ├── setup_whatsapp_cloud.py
│   ├── shared_profile_warning.py
│   ├── shared_session_attach.py
│   ├── sizefmt.py
│   ├── skills_config.py
│   ├── skills_hub.py
│   ├── skin_cmd.py
│   ├── skin_engine.py
│   ├── slack_cli.py
│   ├── slash_exec.py
│   ├── source_build.py
│   ├── source_check.py
│   ├── source_completion.py
│   ├── source_releases.py
│   ├── source_stamp.py
│   ├── sqlite_runtime.py
│   ├── sqlite_safe_read.py
│   ├── sqlite_util.py
│   ├── ssh_workspace_fs.py
│   ├── stale_modules.py
│   ├── status.py
│   ├── status_auth.py
│   ├── status_bar_git.py
│   ├── status_report.py
│   ├── stderr_timestamp.py
│   ├── stdio.py
│   ├── steward.py
│   ├── stream_json.py
│   ├── suggestions_cmd.py
│   ├── telegram_managed_bot.py
│   ├── terminal_breadcrumbs.py
│   ├── terminal_notify.py
│   ├── timefmt.py
│   ├── timeouts.py
│   ├── tips.py
│   ├── tool_availability_notices.py
│   ├── tools_config.py
│   ├── tools_config_cua.py
│   ├── tools_config_mcp.py
│   ├── tools_config_post_setup.py
│   ├── tools_config_providers.py
│   ├── toolset_scope.py
│   ├── toolset_validation.py
│   ├── uninstall.py
│   ├── update_abort_recovery.py
│   ├── update_channel.py
│   ├── update_cmd.py
│   ├── update_cmd_check.py
│   ├── update_cmd_common.py
│   ├── update_cmd_config.py
│   ├── update_cmd_drain_report.py
│   ├── update_cmd_fleet.py
│   ├── update_cmd_fleet_checkout.py
│   ├── update_cmd_fleet_gatewayless.py
│   ├── update_cmd_git.py
│   ├── update_cmd_maint.py
│   ├── update_cmd_stale_survivors.py
│   ├── update_cmd_stash.py
│   ├── update_cmd_validation.py
│   ├── update_cmd_windows.py
│   ├── update_cmd_zip.py
│   ├── update_completion.py
│   ├── update_contract.py
│   ├── update_finish.py
│   ├── update_fleet_scope.py
│   ├── update_handoff.py
│   ├── update_host_obligation.py
│   ├── update_inventory.py
│   ├── update_lock.py
│   ├── update_owning_install.py
│   ├── update_receipt.py
│   ├── update_restart_recovery.py
│   ├── update_serve_obligations.py
│   ├── update_serve_resume.py
│   ├── update_stage.py
│   ├── urllib_security.py
│   ├── vault.py
│   ├── venv_sync.py
│   ├── vercel_auth.py
│   ├── verify_cmd.py
│   ├── version_info.py
│   ├── voice.py
│   ├── web_deps.py
│   ├── web_git.py
│   ├── web_models.py
│   ├── web_read_coalescing.py
│   ├── web_server.py
│   ├── web_server_chat.py
│   ├── web_server_config.py
│   ├── web_server_cron.py
│   ├── web_server_dashboard.py
│   ├── web_server_files.py
│   ├── web_server_gateway.py
│   ├── web_server_idle_exit.py
│   ├── web_server_idle_proof.py
│   ├── web_server_lifecycle.py
│   ├── web_server_mcp.py
│   ├── web_server_memory.py
│   ├── web_server_messaging.py
│   ├── web_server_oauth.py
│   ├── web_server_profiles.py
│   ├── web_server_sessions.py
│   ├── web_server_skew_exit.py
│   ├── webhook.py
│   ├── win_pty_bridge.py
│   ├── windows_appinstaller_update.py
│   ├── windows_ssh_runtime.py
│   ├── windows_store_update.py
│   ├── worktree_cmd.py
│   ├── worktree_gc.py
│   ├── worktree_ops.py
│   ├── write_approval_commands.py
│   └── xai_retirement.py
├── hermes_platform/   # 12 files, 2 dirs
│   ├── host/   # 4 files
│   │   ├── __init__.py
│   │   ├── facts.py
│   │   ├── products.py
│   │   └── runtime.py
│   ├── resolver/   # 6 files
│   │   ├── __init__.py
│   │   ├── app.py
│   │   ├── availability.py
│   │   ├── base.py
│   │   ├── core.py
│   │   └── known_dirs.py
│   ├── __init__.py
│   └── declaration.py
├── local_tools/   # 1 files
│   └── gen_project_map.py
├── locales/   # 35 files
│   ├── _keys.desktop.json
│   ├── _keys.tui.json
│   ├── af.tui.yaml
│   ├── af.yaml
│   ├── ar.tui.yaml
│   ├── ar.yaml
│   ├── de.tui.yaml
│   ├── de.yaml
│   ├── en.yaml
│   ├── es.tui.yaml
│   ├── es.yaml
│   ├── fr.tui.yaml
│   ├── fr.yaml
│   ├── ga.tui.yaml
│   ├── ga.yaml
│   ├── hu.tui.yaml
│   ├── hu.yaml
│   ├── it.tui.yaml
│   ├── it.yaml
│   ├── ja.tui.yaml
│   ├── ja.yaml
│   ├── ko.tui.yaml
│   ├── ko.yaml
│   ├── pt.tui.yaml
│   ├── pt.yaml
│   ├── ru.tui.yaml
│   ├── ru.yaml
│   ├── tr.tui.yaml
│   ├── tr.yaml
│   ├── uk.tui.yaml
│   ├── uk.yaml
│   ├── zh-hant.tui.yaml
│   ├── zh-hant.yaml
│   ├── zh.tui.yaml
│   └── zh.yaml
├── minerva-monorepo/   # 1780 files, 2 dirs
│   ├── apps/   # 1707 files, 6 dirs
│   │   ├── agency-web/   # 1388 files, 7 dirs
│   │   │   ├── app/   # 377 files, 18 dirs
│   │   │   │   ├── [slug]/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── about/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── actions/   # 1 files
│   │   │   │   │   └── cms-actions.ts
│   │   │   │   ├── admin/   # 14 files, 3 dirs
│   │   │   │   │   ├── (auth)/   # 1 files, 1 dirs
│   │   │   │   │   │   └── login/   # 1 files
│   │   │   │   │   │       └── page.tsx
│   │   │   │   │   ├── (dashboard)/   # 5 files, 1 dirs
│   │   │   │   │   │   ├── pages/   # 3 files, 2 dirs
│   │   │   │   │   │   │   ├── [id]/   # 1 files
│   │   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   │   ├── new/   # 1 files
│   │   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   ├── layout.tsx
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── components/   # 8 files, 1 dirs
│   │   │   │   │       ├── editor/   # 5 files
│   │   │   │   │       │   ├── MediaPicker.tsx
│   │   │   │   │       │   ├── SectionFields.tsx
│   │   │   │   │       │   ├── TiptapEditor.tsx
│   │   │   │   │       │   ├── controls.tsx
│   │   │   │   │       │   └── text-doc.ts
│   │   │   │   │       ├── NewPageForm.tsx
│   │   │   │   │       ├── PageEditor.tsx
│   │   │   │   │       └── SignOutButton.tsx
│   │   │   │   ├── api/   # 3 files, 2 dirs
│   │   │   │   │   ├── pages/   # 2 files, 1 dirs
│   │   │   │   │   │   ├── [id]/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   └── v1/   # 1 files, 1 dirs
│   │   │   │   │       └── intake/   # 1 files
│   │   │   │   │           └── route.ts
│   │   │   │   ├── blog/   # 2 files, 1 dirs
│   │   │   │   │   ├── [slug]/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── components/   # 13 files
│   │   │   │   │   ├── AboutScripts.tsx
│   │   │   │   │   ├── ContactScripts.tsx
│   │   │   │   │   ├── ContentScripts.tsx
│   │   │   │   │   ├── CustomCursor.tsx
│   │   │   │   │   ├── Footer.tsx
│   │   │   │   │   ├── HomeCoreScripts.tsx
│   │   │   │   │   ├── HomeScripts.tsx
│   │   │   │   │   ├── IndustriesScripts.tsx
│   │   │   │   │   ├── LiquidGlassCta.tsx
│   │   │   │   │   ├── Navbar.tsx
│   │   │   │   │   ├── PolicyScripts.tsx
│   │   │   │   │   ├── ServicesScripts.tsx
│   │   │   │   │   └── SolutionsScripts.tsx
│   │   │   │   ├── contact/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── cookie-policy/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── css/   # 6 files
│   │   │   │   │   ├── about.css
│   │   │   │   │   ├── core-styles.css
│   │   │   │   │   ├── embeds.css
│   │   │   │   │   ├── privacy.css
│   │   │   │   │   ├── style.css
│   │   │   │   │   └── works.css
│   │   │   │   ├── editorial-policy/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── industries/   # 5 files, 5 dirs
│   │   │   │   │   ├── ai/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── fintech/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── healthcare/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── saas/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── web3/   # 1 files
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── privacy-policy/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── resources-courses/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── sections/   # 304 files, 12 dirs
│   │   │   │   │   ├── about/   # 7 files
│   │   │   │   │   │   ├── ContactCta.tsx
│   │   │   │   │   │   ├── Dna.tsx
│   │   │   │   │   │   ├── Hero.tsx
│   │   │   │   │   │   ├── Market.tsx
│   │   │   │   │   │   ├── Quality.tsx
│   │   │   │   │   │   ├── Team.tsx
│   │   │   │   │   │   └── Values.tsx
│   │   │   │   │   ├── blog/   # 2 files
│   │   │   │   │   │   ├── BlogFeed.tsx
│   │   │   │   │   │   └── Match.tsx
│   │   │   │   │   ├── cms/   # 7 files, 1 dirs
│   │   │   │   │   │   ├── blocks/   # 4 files
│   │   │   │   │   │   │   ├── ContentBlocks.tsx
│   │   │   │   │   │   │   ├── HeroBlock.tsx
│   │   │   │   │   │   │   ├── ListBlocks.tsx
│   │   │   │   │   │   │   └── shared.tsx
│   │   │   │   │   │   ├── CmsPostFeed.tsx
│   │   │   │   │   │   ├── CmsRenderer.tsx
│   │   │   │   │   │   └── ScriptsBundle.tsx
│   │   │   │   │   ├── common/   # 10 files
│   │   │   │   │   │   ├── AboutMarket.tsx
│   │   │   │   │   │   ├── Awards.tsx
│   │   │   │   │   │   ├── Cases.tsx
│   │   │   │   │   │   ├── CasesBanner.tsx
│   │   │   │   │   │   ├── Contact.tsx
│   │   │   │   │   │   ├── Faq.tsx
│   │   │   │   │   │   ├── IndustryNiches.tsx
│   │   │   │   │   │   ├── Location.tsx
│   │   │   │   │   │   ├── Partners.tsx
│   │   │   │   │   │   └── Reviews.tsx
│   │   │   │   │   ├── contact/   # 5 files
│   │   │   │   │   │   ├── ContactHero.tsx
│   │   │   │   │   │   ├── Match.tsx
│   │   │   │   │   │   ├── Process.tsx
│   │   │   │   │   │   ├── Reviews.tsx
│   │   │   │   │   │   └── Team.tsx
│   │   │   │   │   ├── home/   # 4 files
│   │   │   │   │   │   ├── Hero.tsx
│   │   │   │   │   │   ├── Services.tsx
│   │   │   │   │   │   ├── Solutions.tsx
│   │   │   │   │   │   └── VideoSlider.tsx
│   │   │   │   │   ├── industries/   # 57 files
│   │   │   │   │   │   ├── CasesBannerAi.tsx
│   │   │   │   │   │   ├── CasesBannerFintech.tsx
│   │   │   │   │   │   ├── CasesBannerHealthcare.tsx
│   │   │   │   │   │   ├── CasesBannerSaas.tsx
│   │   │   │   │   │   ├── CasesBannerWeb3.tsx
│   │   │   │   │   │   ├── FaqAi.tsx
│   │   │   │   │   │   ├── FaqFintech.tsx
│   │   │   │   │   │   ├── FaqHealthcare.tsx
│   │   │   │   │   │   ├── FaqSaas.tsx
│   │   │   │   │   │   ├── FaqWeb3.tsx
│   │   │   │   │   │   ├── ForYouSaas.tsx
│   │   │   │   │   │   ├── HeroAi.tsx
│   │   │   │   │   │   ├── HeroFintech.tsx
│   │   │   │   │   │   ├── HeroHealthcare.tsx
│   │   │   │   │   │   ├── HeroSaas.tsx
│   │   │   │   │   │   ├── HeroWeb3.tsx
│   │   │   │   │   │   ├── IApproachAi.tsx
│   │   │   │   │   │   ├── IApproachFintech.tsx
│   │   │   │   │   │   ├── IApproachHealthcare.tsx
│   │   │   │   │   │   ├── IApproachSaas.tsx
│   │   │   │   │   │   ├── IApproachWeb3.tsx
│   │   │   │   │   │   ├── IPrinciplesAi.tsx
│   │   │   │   │   │   ├── IPrinciplesFintech.tsx
│   │   │   │   │   │   ├── IPrinciplesHealthcare.tsx
│   │   │   │   │   │   ├── IPrinciplesSaas.tsx
│   │   │   │   │   │   ├── IPrinciplesWeb3.tsx
│   │   │   │   │   │   ├── IProductAi.tsx
│   │   │   │   │   │   ├── IProductFintech.tsx
│   │   │   │   │   │   ├── IProductHealthcare.tsx
│   │   │   │   │   │   ├── IProductWeb3.tsx
│   │   │   │   │   │   ├── IXpAi.tsx
│   │   │   │   │   │   ├── IXpFintech.tsx
│   │   │   │   │   │   ├── IXpHealthcare.tsx
│   │   │   │   │   │   ├── IXpSaas.tsx
│   │   │   │   │   │   ├── IXpWeb3.tsx
│   │   │   │   │   │   ├── IndustriesCasesAi.tsx
│   │   │   │   │   │   ├── IndustriesCasesFintech.tsx
│   │   │   │   │   │   ├── IndustriesCasesHealthcare.tsx
│   │   │   │   │   │   ├── IndustriesCasesSaas.tsx
│   │   │   │   │   │   ├── IndustriesCasesWeb3.tsx
│   │   │   │   │   │   ├── IndustryNichesAi.tsx
│   │   │   │   │   │   ├── IndustryNichesFintech.tsx
│   │   │   │   │   │   ├── IndustryNichesHealthcare.tsx
│   │   │   │   │   │   ├── IndustryNichesSaas.tsx
│   │   │   │   │   │   ├── IndustryNichesWeb3.tsx
│   │   │   │   │   │   ├── Match.tsx
│   │   │   │   │   │   ├── MatchHealthcare.tsx
│   │   │   │   │   │   ├── MatchSaas.tsx
│   │   │   │   │   │   ├── PageReviewsSaas.tsx
│   │   │   │   │   │   ├── Partners.tsx
│   │   │   │   │   │   ├── PartnersSaas.tsx
│   │   │   │   │   │   ├── Quality.tsx
│   │   │   │   │   │   ├── QualityHealthcare.tsx
│   │   │   │   │   │   ├── QualitySaas.tsx
│   │   │   │   │   │   ├── Review.tsx
│   │   │   │   │   │   ├── ReviewHealthcare.tsx
│   │   │   │   │   │   └── ReviewSaas.tsx
│   │   │   │   │   ├── policy/   # 3 files
│   │   │   │   │   │   ├── CookiePolicy.tsx
│   │   │   │   │   │   ├── EditorialPolicy.tsx
│   │   │   │   │   │   └── PrivacyPolicy.tsx
│   │   │   │   │   ├── resources/   # 1 files
│   │   │   │   │   │   └── EmailCourses.tsx
│   │   │   │   │   ├── services/   # 157 files
│   │   │   │   │   │   ├── AwardsBrandIdentity.tsx
│   │   │   │   │   │   ├── AwardsGraphicDesign.tsx
│   │   │   │   │   │   ├── AwardsMobileDesign.tsx
│   │   │   │   │   │   ├── CasesBannerBrandIdentity.tsx
│   │   │   │   │   │   ├── CasesBannerGraphicDesign.tsx
│   │   │   │   │   │   ├── CasesBannerLandingPageDesign.tsx
│   │   │   │   │   │   ├── CasesBannerMobileDesign.tsx
│   │   │   │   │   │   ├── CasesBannerPitchDeck.tsx
│   │   │   │   │   │   ├── CasesBannerProductDiscovery.tsx
│   │   │   │   │   │   ├── CasesBannerProofOfConcept.tsx
│   │   │   │   │   │   ├── CasesBannerUiConcept.tsx
│   │   │   │   │   │   ├── CasesBannerUiUxDesign.tsx
│   │   │   │   │   │   ├── CasesBannerUxAudit.tsx
│   │   │   │   │   │   ├── CasesBannerWebDesign.tsx
│   │   │   │   │   │   ├── CasesBannerWebflow.tsx
│   │   │   │   │   │   ├── CasesBrandIdentity.tsx
│   │   │   │   │   │   ├── CasesGraphicDesign.tsx
│   │   │   │   │   │   ├── CasesLandingPageDesign.tsx
│   │   │   │   │   │   ├── CasesMobileDesign.tsx
│   │   │   │   │   │   ├── CasesPitchDeck.tsx
│   │   │   │   │   │   ├── CasesProductDiscovery.tsx
│   │   │   │   │   │   ├── CasesProofOfConcept.tsx
│   │   │   │   │   │   ├── CasesUiConcept.tsx
│   │   │   │   │   │   ├── CasesUiUxDesign.tsx
│   │   │   │   │   │   ├── CasesUxAudit.tsx
│   │   │   │   │   │   ├── CasesWebDesign.tsx
│   │   │   │   │   │   ├── CasesWebflow.tsx
│   │   │   │   │   │   ├── CreateBrandIdentity.tsx
│   │   │   │   │   │   ├── CreateGraphicDesign.tsx
│   │   │   │   │   │   ├── CreateWebDesign.tsx
│   │   │   │   │   │   ├── DeliverablesGraphicDesign.tsx
│   │   │   │   │   │   ├── DevBenefits.tsx
│   │   │   │   │   │   ├── DevCasesMobileDevelopment.tsx
│   │   │   │   │   │   ├── DevCasesWebDevelopment.tsx
│   │   │   │   │   │   ├── DevCtaMobileDevelopment.tsx
│   │   │   │   │   │   ├── DevCtaWebDevelopment.tsx
│   │   │   │   │   │   ├── DevHeroMobileDevelopment.tsx
│   │   │   │   │   │   ├── DevHeroWebDevelopment.tsx
│   │   │   │   │   │   ├── DevPrinciplesMobileDevelopment.tsx
│   │   │   │   │   │   ├── DevPrinciplesWebDevelopment.tsx
│   │   │   │   │   │   ├── DevProcessMobileDevelopment.tsx
│   │   │   │   │   │   ├── DevProcessWebDevelopment.tsx
│   │   │   │   │   │   ├── DevTestimonials.tsx
│   │   │   │   │   │   ├── DevToolsMobileDevelopment.tsx
│   │   │   │   │   │   ├── DevToolsWebDevelopment.tsx
│   │   │   │   │   │   ├── DiscoverBrandIdentity.tsx
│   │   │   │   │   │   ├── DiscoverGraphicDesign.tsx
│   │   │   │   │   │   ├── DiscoverLandingPageDesign.tsx
│   │   │   │   │   │   ├── DiscoverMobileDesign.tsx
│   │   │   │   │   │   ├── DiscoverPitchDeck.tsx
│   │   │   │   │   │   ├── DiscoverProductDiscovery.tsx
│   │   │   │   │   │   ├── DiscoverProofOfConcept.tsx
│   │   │   │   │   │   ├── DiscoverUiConcept.tsx
│   │   │   │   │   │   ├── DiscoverUiUxDesign.tsx
│   │   │   │   │   │   ├── DiscoverUxAudit.tsx
│   │   │   │   │   │   ├── DiscoverWebDesign.tsx
│   │   │   │   │   │   ├── ExpertiseMobileDevelopment.tsx
│   │   │   │   │   │   ├── ExpertiseWebDevelopment.tsx
│   │   │   │   │   │   ├── ExpertiseWebflow.tsx
│   │   │   │   │   │   ├── FaqBrandIdentity.tsx
│   │   │   │   │   │   ├── FaqGraphicDesign.tsx
│   │   │   │   │   │   ├── FaqLandingPageDesign.tsx
│   │   │   │   │   │   ├── FaqMobileDesign.tsx
│   │   │   │   │   │   ├── FaqPitchDeck.tsx
│   │   │   │   │   │   ├── FaqProductDiscovery.tsx
│   │   │   │   │   │   ├── FaqProofOfConcept.tsx
│   │   │   │   │   │   ├── FaqUiConcept.tsx
│   │   │   │   │   │   ├── FaqUiUxDesign.tsx
│   │   │   │   │   │   ├── FaqUxAudit.tsx
│   │   │   │   │   │   ├── FaqWebDesign.tsx
│   │   │   │   │   │   ├── FaqWebflow.tsx
│   │   │   │   │   │   ├── ForYouBrandIdentity.tsx
│   │   │   │   │   │   ├── ForYouGraphicDesign.tsx
│   │   │   │   │   │   ├── ForYouLandingPageDesign.tsx
│   │   │   │   │   │   ├── ForYouMobileDesign.tsx
│   │   │   │   │   │   ├── ForYouPitchDeck.tsx
│   │   │   │   │   │   ├── ForYouProofOfConcept.tsx
│   │   │   │   │   │   ├── ForYouUiConcept.tsx
│   │   │   │   │   │   ├── ForYouUiUxDesign.tsx
│   │   │   │   │   │   ├── ForYouWebDesign.tsx
│   │   │   │   │   │   ├── ForYouWebflow.tsx
│   │   │   │   │   │   ├── HeroBrandIdentity.tsx
│   │   │   │   │   │   ├── HeroGraphicDesign.tsx
│   │   │   │   │   │   ├── HeroLandingPageDesign.tsx
│   │   │   │   │   │   ├── HeroMobileDesign.tsx
│   │   │   │   │   │   ├── HeroPitchDeck.tsx
│   │   │   │   │   │   ├── HeroProductDiscovery.tsx
│   │   │   │   │   │   ├── HeroProofOfConcept.tsx
│   │   │   │   │   │   ├── HeroUiConcept.tsx
│   │   │   │   │   │   ├── HeroUiUxDesign.tsx
│   │   │   │   │   │   ├── HeroUxAudit.tsx
│   │   │   │   │   │   ├── HeroWebDesign.tsx
│   │   │   │   │   │   ├── HeroWebflow.tsx
│   │   │   │   │   │   ├── IPrinciplesWebflow.tsx
│   │   │   │   │   │   ├── IssuesProductDiscovery.tsx
│   │   │   │   │   │   ├── IssuesProofOfConcept.tsx
│   │   │   │   │   │   ├── IssuesUxAudit.tsx
│   │   │   │   │   │   ├── MatchBrandIdentity.tsx
│   │   │   │   │   │   ├── MatchGraphicDesign.tsx
│   │   │   │   │   │   ├── MatchLandingPageDesign.tsx
│   │   │   │   │   │   ├── MatchMobileDesign.tsx
│   │   │   │   │   │   ├── MatchPitchDeck.tsx
│   │   │   │   │   │   ├── MatchProductDiscovery.tsx
│   │   │   │   │   │   ├── MatchProofOfConcept.tsx
│   │   │   │   │   │   ├── MatchUiConcept.tsx
│   │   │   │   │   │   ├── MatchUiUxDesign.tsx
│   │   │   │   │   │   ├── MatchWebDesign.tsx
│   │   │   │   │   │   ├── MatchWebflow.tsx
│   │   │   │   │   │   ├── MvpInvestorsBrandIdentity.tsx
│   │   │   │   │   │   ├── MvpInvestorsLandingPageDesign.tsx
│   │   │   │   │   │   ├── MvpInvestorsMobileDesign.tsx
│   │   │   │   │   │   ├── MvpInvestorsPitchDeck.tsx
│   │   │   │   │   │   ├── MvpInvestorsProductDiscovery.tsx
│   │   │   │   │   │   ├── MvpInvestorsProofOfConcept.tsx
│   │   │   │   │   │   ├── MvpInvestorsUiConcept.tsx
│   │   │   │   │   │   ├── MvpInvestorsUiUxDesign.tsx
│   │   │   │   │   │   ├── MvpInvestorsUxAudit.tsx
│   │   │   │   │   │   ├── MvpInvestorsWebDesign.tsx
│   │   │   │   │   │   ├── PageContactUxAudit.tsx
│   │   │   │   │   │   ├── PageToolsWebflow.tsx
│   │   │   │   │   │   ├── Partners.tsx
│   │   │   │   │   │   ├── ProcessBrandIdentity.tsx
│   │   │   │   │   │   ├── ProcessGraphicDesign.tsx
│   │   │   │   │   │   ├── ProcessLandingPageDesign.tsx
│   │   │   │   │   │   ├── ProcessMobileDesign.tsx
│   │   │   │   │   │   ├── ProcessPitchDeck.tsx
│   │   │   │   │   │   ├── ProcessProductDiscovery.tsx
│   │   │   │   │   │   ├── ProcessProofOfConcept.tsx
│   │   │   │   │   │   ├── ProcessUiConcept.tsx
│   │   │   │   │   │   ├── ProcessUiUxDesign.tsx
│   │   │   │   │   │   ├── ProcessUxAudit.tsx
│   │   │   │   │   │   ├── ProcessWebDesign.tsx
│   │   │   │   │   │   ├── ProcessWebflow.tsx
│   │   │   │   │   │   ├── QualityBrandIdentity.tsx
│   │   │   │   │   │   ├── QualityGraphicDesign.tsx
│   │   │   │   │   │   ├── QualityLandingPageDesign.tsx
│   │   │   │   │   │   ├── ReviewBrandIdentity.tsx
│   │   │   │   │   │   ├── ReviewGraphicDesign.tsx
│   │   │   │   │   │   ├── ReviewLandingPageDesign.tsx
│   │   │   │   │   │   ├── ReviewMobileDesign.tsx
│   │   │   │   │   │   ├── ReviewPitchDeck.tsx
│   │   │   │   │   │   ├── ReviewProductDiscovery.tsx
│   │   │   │   │   │   ├── ReviewProofOfConcept.tsx
│   │   │   │   │   │   ├── ReviewUiUxDesign.tsx
│   │   │   │   │   │   ├── ReviewUxAudit.tsx
│   │   │   │   │   │   ├── ReviewWebDesign.tsx
│   │   │   │   │   │   ├── ReviewWebflow.tsx
│   │   │   │   │   │   ├── TeamBrandIdentity.tsx
│   │   │   │   │   │   ├── TeamGraphicDesign.tsx
│   │   │   │   │   │   ├── TeamLandingPageDesign.tsx
│   │   │   │   │   │   ├── TeamMobileDesign.tsx
│   │   │   │   │   │   ├── TeamPitchDeck.tsx
│   │   │   │   │   │   ├── TeamProductDiscovery.tsx
│   │   │   │   │   │   ├── TeamProofOfConcept.tsx
│   │   │   │   │   │   ├── TeamUiConcept.tsx
│   │   │   │   │   │   ├── TeamWebDesign.tsx
│   │   │   │   │   │   └── TeamWebflow.tsx
│   │   │   │   │   ├── solutions/   # 47 files
│   │   │   │   │   │   ├── CasesBannerMvp.tsx
│   │   │   │   │   │   ├── CasesBannerMvp2.tsx
│   │   │   │   │   │   ├── CasesBannerMvp3.tsx
│   │   │   │   │   │   ├── CasesBannerPr.tsx
│   │   │   │   │   │   ├── CasesBannerPr2.tsx
│   │   │   │   │   │   ├── CasesBannerPr3.tsx
│   │   │   │   │   │   ├── CasesBannerTe.tsx
│   │   │   │   │   │   ├── CasesBannerTe2.tsx
│   │   │   │   │   │   ├── CasesMvp.tsx
│   │   │   │   │   │   ├── CasesPr.tsx
│   │   │   │   │   │   ├── CasesTe.tsx
│   │   │   │   │   │   ├── CompaniesMvp.tsx
│   │   │   │   │   │   ├── CompaniesPr.tsx
│   │   │   │   │   │   ├── CompaniesTe.tsx
│   │   │   │   │   │   ├── ConcernPr.tsx
│   │   │   │   │   │   ├── ContactMvp.tsx
│   │   │   │   │   │   ├── ContactPr.tsx
│   │   │   │   │   │   ├── ContactTe.tsx
│   │   │   │   │   │   ├── DeliverablesMvp.tsx
│   │   │   │   │   │   ├── DeliverablesPr.tsx
│   │   │   │   │   │   ├── ExperienceTe.tsx
│   │   │   │   │   │   ├── ExpertiseMvp.tsx
│   │   │   │   │   │   ├── FaqMvp.tsx
│   │   │   │   │   │   ├── FaqPr.tsx
│   │   │   │   │   │   ├── FaqTe.tsx
│   │   │   │   │   │   ├── ForYouMvp.tsx
│   │   │   │   │   │   ├── ForYouPr.tsx
│   │   │   │   │   │   ├── ForYouTe.tsx
│   │   │   │   │   │   ├── GrowthTe.tsx
│   │   │   │   │   │   ├── HeroMvp.tsx
│   │   │   │   │   │   ├── HeroPr.tsx
│   │   │   │   │   │   ├── HeroTe.tsx
│   │   │   │   │   │   ├── InvestorsMvp.tsx
│   │   │   │   │   │   ├── ProcessMvp.tsx
│   │   │   │   │   │   ├── ProcessPr.tsx
│   │   │   │   │   │   ├── Pros.tsx
│   │   │   │   │   │   ├── RedesignPr.tsx
│   │   │   │   │   │   ├── ReviewMvp.tsx
│   │   │   │   │   │   ├── ReviewMvp2.tsx
│   │   │   │   │   │   ├── ReviewPr.tsx
│   │   │   │   │   │   ├── ReviewPr2.tsx
│   │   │   │   │   │   ├── ReviewTe.tsx
│   │   │   │   │   │   ├── ReviewTe2.tsx
│   │   │   │   │   │   ├── ReviewTe3.tsx
│   │   │   │   │   │   ├── ReviewTe4.tsx
│   │   │   │   │   │   ├── StartupsMvp.tsx
│   │   │   │   │   │   └── ValueMvp.tsx
│   │   │   │   │   └── works/   # 4 files
│   │   │   │   │       ├── Match.tsx
│   │   │   │   │       ├── WorksFeed.tsx
│   │   │   │   │       ├── WorksHero.tsx
│   │   │   │   │       └── WorksTrending.tsx
│   │   │   │   ├── services/   # 14 files, 14 dirs
│   │   │   │   │   ├── brand-identity/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── graphic-design/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── landing-page-design/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── mobile-design/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── mobile-development/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── pitch-deck/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── product-discovery/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── proof-of-concept/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── ui-concept/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── ui-ux-design/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── ux-audit/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── web-design/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── web-development/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── webflow/   # 1 files
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── solutions/   # 3 files, 3 dirs
│   │   │   │   │   ├── mvp/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── product-redesign/   # 1 files
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── team-extension/   # 1 files
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── works/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── globals.css
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── sitemap.ts
│   │   │   ├── css/   # 2 files
│   │   │   │   ├── admin.css
│   │   │   │   └── cms-blocks.css
│   │   │   ├── lib/   # 12 files, 2 dirs
│   │   │   │   ├── cms/   # 9 files, 1 dirs
│   │   │   │   │   ├── sections/   # 2 files
│   │   │   │   │   │   ├── registry.tsx
│   │   │   │   │   │   └── schema.ts
│   │   │   │   │   ├── admin-guard.ts
│   │   │   │   │   ├── page-groups.ts
│   │   │   │   │   ├── page-metadata.ts
│   │   │   │   │   ├── page-service.ts
│   │   │   │   │   ├── queries.ts
│   │   │   │   │   ├── render-rich-text.ts
│   │   │   │   │   └── types.ts
│   │   │   │   └── supabase/   # 3 files
│   │   │   │       ├── admin.ts
│   │   │   │       ├── client.ts
│   │   │   │       └── server.ts
│   │   │   ├── public/   # 977 files, 5 dirs
│   │   │   │   ├── img/   # 586 files, 3 dirs
│   │   │   │   │   ├── brands/   # 7 files
│   │   │   │   │   │   ├── bacngaroo_thumbnail_codecanyon.png
│   │   │   │   │   │   ├── bangaroo_app_logo.png
│   │   │   │   │   │   ├── bangarooplaystore.png
│   │   │   │   │   │   ├── lamatfavicon.png
│   │   │   │   │   │   ├── lamatfull_logo_sq.png
│   │   │   │   │   │   ├── lamatlogo-dark.png
│   │   │   │   │   │   └── lamatsymbol-cl.png
│   │   │   │   │   ├── reviews/   # 6 files
│   │   │   │   │   │   ├── amara_rossi.PNG
│   │   │   │   │   │   ├── hennsion.PNG
│   │   │   │   │   │   ├── moses.jpg
│   │   │   │   │   │   ├── oheneba.jpeg
│   │   │   │   │   │   ├── sbo.jpg
│   │   │   │   │   │   └── tsela_nawe_chairperson.JPG
│   │   │   │   │   ├── team/   # 7 files
│   │   │   │   │   │   ├── sbo_maggz.png
│   │   │   │   │   │   ├── team-560x300.png
│   │   │   │   │   │   ├── team-bday.jpg
│   │   │   │   │   │   ├── team-circles.png
│   │   │   │   │   │   ├── team.jpg
│   │   │   │   │   │   ├── team1.jpg
│   │   │   │   │   │   └── team2.jpg
│   │   │   │   │   ├── 00998cab65dc.webp
│   │   │   │   │   ├── 01639df5fb60.png
│   │   │   │   │   ├── 01c1bd7407f2.png
│   │   │   │   │   ├── 02c28607dbd8.avif
│   │   │   │   │   ├── 02d62729fb99.webp
│   │   │   │   │   ├── 03091459c136.webp
│   │   │   │   │   ├── 038ff4c334fb.webp
│   │   │   │   │   ├── 03a0fb4eebac.webp
│   │   │   │   │   ├── 046dbca3772e.webp
│   │   │   │   │   ├── 04b102704c87.webp
│   │   │   │   │   ├── 052dc0c2cd42.webp
│   │   │   │   │   ├── 0603eeb3941b.png
│   │   │   │   │   ├── 063d49edf4a5.avif
│   │   │   │   │   ├── 06baf24f5c71.avif
│   │   │   │   │   ├── 06d613d7515f.webp
│   │   │   │   │   ├── 070112067ed8.webp
│   │   │   │   │   ├── 0706803ab47c.webp
│   │   │   │   │   ├── 074abd47fbfb.webp
│   │   │   │   │   ├── 07b0cb0c9f4e.webp
│   │   │   │   │   ├── 07e3c9fc6e6e.webp
│   │   │   │   │   ├── 08775c9774b3.png
│   │   │   │   │   ├── 0887bfeaaf7b.webp
│   │   │   │   │   ├── 092ad7e764fe.avif
│   │   │   │   │   ├── 099e2917ec30.webp
│   │   │   │   │   ├── 09b210461cb0.png
│   │   │   │   │   ├── 0a28cff898e1.webp
│   │   │   │   │   ├── 0a619e735ed4.webp
│   │   │   │   │   ├── 0b88dc7ef7c1.webp
│   │   │   │   │   ├── 0c817748024b.webp
│   │   │   │   │   ├── 0c88c5ae6647.webp
│   │   │   │   │   ├── 0cb4ef388294.webp
│   │   │   │   │   ├── 0ccf6d899703.png
│   │   │   │   │   ├── 0cefec98b110.png
│   │   │   │   │   ├── 0d059a2381b7.webp
│   │   │   │   │   ├── 0d13aaa95e45.webp
│   │   │   │   │   ├── 0d2d05468905.png
│   │   │   │   │   ├── 0d4e1f68380b.png
│   │   │   │   │   ├── 0db89b817129.webp
│   │   │   │   │   ├── 0e23c5621b0b.webp
│   │   │   │   │   ├── 0f91430a56e7.webp
│   │   │   │   │   ├── 103255bac73c.png
│   │   │   │   │   ├── 107db975523e.webp
│   │   │   │   │   ├── 10d0ea1fb9cc.webp
│   │   │   │   │   ├── 1182cc5f6dc8.webp
│   │   │   │   │   ├── 11a43e8835be.webp
│   │   │   │   │   ├── 11c7259aae7e.webp
│   │   │   │   │   ├── 11d90d442ab9.avif
│   │   │   │   │   ├── 121b6f7938f7.webp
│   │   │   │   │   ├── 1261437ca864.webp
│   │   │   │   │   ├── 126618abe7c7.webp
│   │   │   │   │   ├── 12d6646abd93.webp
│   │   │   │   │   ├── 136ef615c8a0.png
│   │   │   │   │   ├── 13777bfd6d03.png
│   │   │   │   │   ├── 13b1ab6aae7d.webp
│   │   │   │   │   ├── 13caeb571013.webp
│   │   │   │   │   ├── 13f026ba45a0.webp
│   │   │   │   │   ├── 141754ffea94.webp
│   │   │   │   │   ├── 144a59c8af2e.webp
│   │   │   │   │   ├── 14a96ee81c57.webp
│   │   │   │   │   ├── 14ef6a205f28.webp
│   │   │   │   │   ├── 152c1afea3ed.webp
│   │   │   │   │   ├── 15ae94401144.webp
│   │   │   │   │   ├── 15e22bb0b0a2.webp
│   │   │   │   │   ├── 163f588547cd.webp
│   │   │   │   │   ├── 16725f9eb2c4.webp
│   │   │   │   │   ├── 171902bbaf6c.png
│   │   │   │   │   ├── 171ea08ba30a.png
│   │   │   │   │   ├── 188a37b1d4c8.webp
│   │   │   │   │   ├── 18ea50d857de.webp
│   │   │   │   │   ├── 194470659ee5.webp
│   │   │   │   │   ├── 1989cac9e7a6.webp
│   │   │   │   │   ├── 198cd9d0316f.webp
│   │   │   │   │   ├── 19c87c606725.webp
│   │   │   │   │   ├── 19da9af0a6cb.webp
│   │   │   │   │   ├── 1adcee0dbeca.webp
│   │   │   │   │   ├── 1bd2773654d6.webp
│   │   │   │   │   ├── 1bfa2edef719.avif
│   │   │   │   │   ├── 1c201acb237b.png
│   │   │   │   │   ├── 1c8a669727f5.webp
│   │   │   │   │   ├── 1cd0cbf5b4dc.webp
│   │   │   │   │   ├── 1ce8ffd2ace8.webp
│   │   │   │   │   ├── 1d1a04c1447c.webp
│   │   │   │   │   ├── 1d6027fccd03.avif
│   │   │   │   │   ├── 1d96c3d04ec2.avif
│   │   │   │   │   ├── 1d9d70e1aa58.png
│   │   │   │   │   ├── 1dc5e5d7d308.png
│   │   │   │   │   ├── 1f0f8965b92d.webp
│   │   │   │   │   ├── 1f3ab9fe0d75.avif
│   │   │   │   │   ├── 1f533ed32370.webp
│   │   │   │   │   ├── 1fc63b3fb01a.webp
│   │   │   │   │   ├── 1fd122c6cc73.webp
│   │   │   │   │   ├── 1fe621c24aa9.webp
│   │   │   │   │   ├── 2027a97777ce.webp
│   │   │   │   │   ├── 205c5719db7e.webp
│   │   │   │   │   ├── 2114aa6556d7.webp
│   │   │   │   │   ├── 21ad5dbad0aa.webp
│   │   │   │   │   ├── 21dc9bb51d28.webp
│   │   │   │   │   ├── 2231441d4fb0.webp
│   │   │   │   │   ├── 22c26e09c6d7.webp
│   │   │   │   │   ├── 22ffc3eaead7.webp
│   │   │   │   │   ├── 23301574c033.png
│   │   │   │   │   ├── 2399106648dd.webp
│   │   │   │   │   ├── 23e978052116.webp
│   │   │   │   │   ├── 2417a98f553a.png
│   │   │   │   │   ├── 25277797db37.png
│   │   │   │   │   ├── 25c0b66a6601.webp
│   │   │   │   │   ├── 2625cbc1eb9d.webp
│   │   │   │   │   ├── 26a7f465da18.webp
│   │   │   │   │   ├── 26e876f9190e.webp
│   │   │   │   │   ├── 2715d5405b02.png
│   │   │   │   │   ├── 2772f4ab5c20.png
│   │   │   │   │   ├── 281a412f02a5.webp
│   │   │   │   │   ├── 295a59e3e1b8.webp
│   │   │   │   │   ├── 2a053ba0d98f.webp
│   │   │   │   │   ├── 2a34bf609ed4.webp
│   │   │   │   │   ├── 2b7c02c88013.webp
│   │   │   │   │   ├── 2b9987a089d7.avif
│   │   │   │   │   ├── 2cccdf3aaa36.webp
│   │   │   │   │   ├── 2d018d0bca86.webp
│   │   │   │   │   ├── 2d325c2e93fb.webp
│   │   │   │   │   ├── 2d630e5e4c8f.webp
│   │   │   │   │   ├── 2d9385ce8055.webp
│   │   │   │   │   ├── 2dcd22edd16a.avif
│   │   │   │   │   ├── 2e089d5c6e29.avif
│   │   │   │   │   ├── 2e83165a176c.webp
│   │   │   │   │   ├── 2f396e1f0e83.webp
│   │   │   │   │   ├── 2fe4535df52f.webp
│   │   │   │   │   ├── 309aa86dc4cf.webp
│   │   │   │   │   ├── 317dc567b90a.webp
│   │   │   │   │   ├── 31a5209931b7.webp
│   │   │   │   │   ├── 31b2a85fab3f.webp
│   │   │   │   │   ├── 32298716a242.webp
│   │   │   │   │   ├── 3229ff854a02.webp
│   │   │   │   │   ├── 324904f95e5d.webp
│   │   │   │   │   ├── 326c2d792478.webp
│   │   │   │   │   ├── 32b47a2dee2c.png
│   │   │   │   │   ├── 336b4577381d.webp
│   │   │   │   │   ├── 33efc0c0fc3b.webp
│   │   │   │   │   ├── 3445b354a4db.webp
│   │   │   │   │   ├── 344bbf0442dc.webp
│   │   │   │   │   ├── 34b9f5e03bde.webp
│   │   │   │   │   ├── 3568088e61fc.webp
│   │   │   │   │   ├── 37727d809276.webp
│   │   │   │   │   ├── 38f7a2feee76.webp
│   │   │   │   │   ├── 399d76f76fca.webp
│   │   │   │   │   ├── 3a07e6c42fe1.webp
│   │   │   │   │   ├── 3aa0cb610f37.webp
│   │   │   │   │   ├── 3aba456949c3.avif
│   │   │   │   │   ├── 3abef5711d1a.webp
│   │   │   │   │   ├── 3b0b1aaebfac.webp
│   │   │   │   │   ├── 3d5cf90de48e.webp
│   │   │   │   │   ├── 3ecc2954e373.webp
│   │   │   │   │   ├── 3f66e9570244.webp
│   │   │   │   │   ├── 4.png
│   │   │   │   │   ├── 401d73f33c64.png
│   │   │   │   │   ├── 405535700a02.png
│   │   │   │   │   ├── 40f79bb3b417.webp
│   │   │   │   │   ├── 41c5fc682452.webp
│   │   │   │   │   ├── 421d51362f92.webp
│   │   │   │   │   ├── 427ab0898b70.webp
│   │   │   │   │   ├── 44a981c9c3e4.webp
│   │   │   │   │   ├── 4537b5e8fcd1.webp
│   │   │   │   │   ├── 455bf183de7e.webp
│   │   │   │   │   ├── 46454533da04.webp
│   │   │   │   │   ├── 46462d3db1c8.webp
│   │   │   │   │   ├── 4698cdd276c9.png
│   │   │   │   │   ├── 473ea2d765f0.png
│   │   │   │   │   ├── 4937658e14e7.png
│   │   │   │   │   ├── 4ab79346a8ee.avif
│   │   │   │   │   ├── 4b4228044c4b.avif
│   │   │   │   │   ├── 4bd59aaea7f3.webp
│   │   │   │   │   ├── 4c6d636ddd27.webp
│   │   │   │   │   ├── 4c806deb7117.webp
│   │   │   │   │   ├── 4d096e9aa382.avif
│   │   │   │   │   ├── 4e092cce1ed8.webp
│   │   │   │   │   ├── 4e5116051ad2.avif
│   │   │   │   │   ├── 4ec50e947b65.webp
│   │   │   │   │   ├── 501f195eda31.webp
│   │   │   │   │   ├── 5076ffee5384.webp
│   │   │   │   │   ├── 50e6feea0216.webp
│   │   │   │   │   ├── 51d11019ff21.webp
│   │   │   │   │   ├── 51d71f91aed9.webp
│   │   │   │   │   ├── 522d4740b3b6.png
│   │   │   │   │   ├── 526b24a34819.webp
│   │   │   │   │   ├── 530a2b7cc7ff.webp
│   │   │   │   │   ├── 533a61db2380.avif
│   │   │   │   │   ├── 53d72ebc07ae.webp
│   │   │   │   │   ├── 543da12dd44b.webp
│   │   │   │   │   ├── 551839014e8d.webp
│   │   │   │   │   ├── 5547251a95bb.webp
│   │   │   │   │   ├── 55f346f7a96d.png
│   │   │   │   │   ├── 5848953dd01b.webp
│   │   │   │   │   ├── 585d85ac7f71.png
│   │   │   │   │   ├── 593cb9570c45.webp
│   │   │   │   │   ├── 5972a7d379bf.avif
│   │   │   │   │   ├── 5a7db25b5dbd.webp
│   │   │   │   │   ├── 5aae0840a35a.webp
│   │   │   │   │   ├── 5b69d9c0dda8.webp
│   │   │   │   │   ├── 5bba6df3ac84.webp
│   │   │   │   │   ├── 5c062735747e.webp
│   │   │   │   │   ├── 5c820fd636aa.png
│   │   │   │   │   ├── 5d347c3420dc.png
│   │   │   │   │   ├── 5ddc22702b6f.png
│   │   │   │   │   ├── 5de4472bd785.webp
│   │   │   │   │   ├── 5e3a8a8ef4f2.webp
│   │   │   │   │   ├── 5e5fe35eb381.webp
│   │   │   │   │   ├── 5e7253fe6eb0.avif
│   │   │   │   │   ├── 5edbb16f1904.png
│   │   │   │   │   ├── 5fd7fba25e5e.webp
│   │   │   │   │   ├── 605c26d18258.webp
│   │   │   │   │   ├── 609db1ddd85d.webp
│   │   │   │   │   ├── 616d2a824f6c.webp
│   │   │   │   │   ├── 622870495c57.png
│   │   │   │   │   ├── 62e7cfbf86b6.webp
│   │   │   │   │   ├── 633c951b3de2.webp
│   │   │   │   │   ├── 644c61995a86.webp
│   │   │   │   │   ├── 64997c7955fc.webp
│   │   │   │   │   ├── 64a30aaf146b.avif
│   │   │   │   │   ├── 65e828f76344.webp
│   │   │   │   │   ├── 663999701905.webp
│   │   │   │   │   ├── 66b0cf235da9.webp
│   │   │   │   │   ├── 66c48329f709.webp
│   │   │   │   │   ├── 687d46e7ea81.webp
│   │   │   │   │   ├── 6897eb527b3e.webp
│   │   │   │   │   ├── 68a86ca3d310.png
│   │   │   │   │   ├── 6a77e546f4a9.webp
│   │   │   │   │   ├── 6a854231b00f.avif
│   │   │   │   │   ├── 6abb01f05e72.webp
│   │   │   │   │   ├── 6ae0f06b53ee.webp
│   │   │   │   │   ├── 6b9819834ae5.webp
│   │   │   │   │   ├── 6ba72f26b5f8.webp
│   │   │   │   │   ├── 6c172e23d7a0.png
│   │   │   │   │   ├── 6cad2da55dc6.webp
│   │   │   │   │   ├── 6cbcf65fe22f.webp
│   │   │   │   │   ├── 6cc998724f11.webp
│   │   │   │   │   ├── 6d2ccd6fd7b4.webp
│   │   │   │   │   ├── 6db84f67a51b.webp
│   │   │   │   │   ├── 6e2105b978b3.webp
│   │   │   │   │   ├── 6ebfd428f122.png
│   │   │   │   │   ├── 6ecef589d5a8.webp
│   │   │   │   │   ├── 6f22a92989ff.avif
│   │   │   │   │   ├── 6f4209ce3c09.webp
│   │   │   │   │   ├── 6f5a28b6fcea.webp
│   │   │   │   │   ├── 6f9891975514.png
│   │   │   │   │   ├── 707783e2baf3.webp
│   │   │   │   │   ├── 71e3a1d3155a.webp
│   │   │   │   │   ├── 726a6eecc2a9.webp
│   │   │   │   │   ├── 72e9748d0ea1.webp
│   │   │   │   │   ├── 73241fe3ee75.png
│   │   │   │   │   ├── 73476caac142.webp
│   │   │   │   │   ├── 73d8a8cdc34e.avif
│   │   │   │   │   ├── 7519b0299b3a.webp
│   │   │   │   │   ├── 773b19c0f7e0.webp
│   │   │   │   │   ├── 79370449c109.webp
│   │   │   │   │   ├── 7abdd07fc069.webp
│   │   │   │   │   ├── 7b13860191f6.png
│   │   │   │   │   ├── 7b4367a68966.webp
│   │   │   │   │   ├── 7c4b8e7bbe69.webp
│   │   │   │   │   ├── 7cd93c3e173b.png
│   │   │   │   │   ├── 7cded09c9a1f.png
│   │   │   │   │   ├── 7d06f5f03456.webp
│   │   │   │   │   ├── 7d526eea59ac.webp
│   │   │   │   │   ├── 7dc90d926bdf.webp
│   │   │   │   │   ├── 7e184746712e.webp
│   │   │   │   │   ├── 7e340f9a1028.png
│   │   │   │   │   ├── 8142d4e86aa3.webp
│   │   │   │   │   ├── 8193634328a6.avif
│   │   │   │   │   ├── 819bf3bf4a1e.webp
│   │   │   │   │   ├── 81a193db891b.webp
│   │   │   │   │   ├── 81b95ec636d4.webp
│   │   │   │   │   ├── 81f99390cd6a.webp
│   │   │   │   │   ├── 821936f7b4e7.webp
│   │   │   │   │   ├── 82870e20cb55.avif
│   │   │   │   │   ├── 833d7c4d7928.webp
│   │   │   │   │   ├── 8384b06a1582.webp
│   │   │   │   │   ├── 8438d19ee1df.webp
│   │   │   │   │   ├── 84c5dabec33c.webp
│   │   │   │   │   ├── 855e5aeac9e5.webp
│   │   │   │   │   ├── 85982049edd7.webp
│   │   │   │   │   ├── 860214c75d71.webp
│   │   │   │   │   ├── 86024e9f49f7.webp
│   │   │   │   │   ├── 862394b475d6.webp
│   │   │   │   │   ├── 865026002517.webp
│   │   │   │   │   ├── 86aa9bffca56.webp
│   │   │   │   │   ├── 87340e00318b.webp
│   │   │   │   │   ├── 87824f28852e.png
│   │   │   │   │   ├── 887b784a6dbf.webp
│   │   │   │   │   ├── 88ca6a1b2919.webp
│   │   │   │   │   ├── 8a462f94abfe.webp
│   │   │   │   │   ├── 8a8f808d45be.webp
│   │   │   │   │   ├── 8acc3a146d0b.webp
│   │   │   │   │   ├── 8afd4dcaa48b.webp
│   │   │   │   │   ├── 8b7b9978fe3c.webp
│   │   │   │   │   ├── 8d155f22f836.webp
│   │   │   │   │   ├── 8dc0bff445f1.webp
│   │   │   │   │   ├── 8e3fbfce4e3a.webp
│   │   │   │   │   ├── 8ea5a55e8a47.png
│   │   │   │   │   ├── 8ed51ac8fa42.webp
│   │   │   │   │   ├── 8f070e522735.webp
│   │   │   │   │   ├── 8f66b4c939d2.webp
│   │   │   │   │   ├── 8fed547a9e76.webp
│   │   │   │   │   ├── 902b26ca71a0.png
│   │   │   │   │   ├── 9315a902fb1a.webp
│   │   │   │   │   ├── 933a4cc1fbe4.webp
│   │   │   │   │   ├── 938f7d6b4fa2.webp
│   │   │   │   │   ├── 93d6bcd2ff32.webp
│   │   │   │   │   ├── 94242a431593.png
│   │   │   │   │   ├── 9425e353b167.webp
│   │   │   │   │   ├── 944ac0549f4d.webp
│   │   │   │   │   ├── 946d8fa0a832.webp
│   │   │   │   │   ├── 9495a695bf8e.webp
│   │   │   │   │   ├── 94eed315e2b8.webp
│   │   │   │   │   ├── 956e989a3066.webp
│   │   │   │   │   ├── 96332ccee846.webp
│   │   │   │   │   ├── 97d50ecb1c91.webp
│   │   │   │   │   ├── 982b460d7d82.webp
│   │   │   │   │   ├── 988da70a7eb4.webp
│   │   │   │   │   ├── 9935ab122e40.webp
│   │   │   │   │   ├── 998911fec64d.webp
│   │   │   │   │   ├── 9ba807a20631.webp
│   │   │   │   │   ├── 9bce88c67c46.avif
│   │   │   │   │   ├── 9bdca49678e0.webp
│   │   │   │   │   ├── 9bea850764ae.webp
│   │   │   │   │   ├── 9c612c29edbb.webp
│   │   │   │   │   ├── 9d817d57d87b.png
│   │   │   │   │   ├── 9d9600e8b65e.webp
│   │   │   │   │   ├── 9d9c7da4895a.webp
│   │   │   │   │   ├── 9d9cd68ae3da.webp
│   │   │   │   │   ├── 9dd41c6652c0.webp
│   │   │   │   │   ├── 9e10ee097819.webp
│   │   │   │   │   ├── 9e48f0608886.webp
│   │   │   │   │   ├── 9f550a941c95.png
│   │   │   │   │   ├── 9f555a2107aa.webp
│   │   │   │   │   ├── 9f5db9840682.png
│   │   │   │   │   ├── 9ffefc7d6b3b.webp
│   │   │   │   │   ├── Bangaroo-inline-thumb.png
│   │   │   │   │   ├── IMG_0044-modified.png
│   │   │   │   │   ├── IMG_0044_comp.jpg
│   │   │   │   │   ├── IMG_6882-modified.png
│   │   │   │   │   ├── IMG_6882.jpeg
│   │   │   │   │   ├── IMG_9555.JPG
│   │   │   │   │   ├── IMG_9556.JPG
│   │   │   │   │   ├── LAMATNEW-big.png
│   │   │   │   │   ├── LAMATNEW-modified.png
│   │   │   │   │   ├── LAMATNEW.png
│   │   │   │   │   ├── a03b4b887333.avif
│   │   │   │   │   ├── a0e8b1d30540.webp
│   │   │   │   │   ├── a1c2bef20aeb.webp
│   │   │   │   │   ├── a1e053bd3323.avif
│   │   │   │   │   ├── a1ea854104a8.webp
│   │   │   │   │   ├── a25b5f266f95.webp
│   │   │   │   │   ├── a2848a30b155.webp
│   │   │   │   │   ├── a2989e5ab61f.webp
│   │   │   │   │   ├── a34918360861.webp
│   │   │   │   │   ├── a3aa7348a486.webp
│   │   │   │   │   ├── a417f03761a5.webp
│   │   │   │   │   ├── a42de3a0dbb6.webp
│   │   │   │   │   ├── a557134bb20d.png
│   │   │   │   │   ├── a5582f044e36.webp
│   │   │   │   │   ├── a661c395344e.avif
│   │   │   │   │   ├── a73270c53966.png
│   │   │   │   │   ├── a795ef1f70f1.webp
│   │   │   │   │   ├── a8205be2a8ae.webp
│   │   │   │   │   ├── a9d9951d8d5c.webp
│   │   │   │   │   ├── ab396111e981.webp
│   │   │   │   │   ├── ab868a2ef0c1.webp
│   │   │   │   │   ├── ac4f35dbab24.webp
│   │   │   │   │   ├── acedd25f20f9.png
│   │   │   │   │   ├── adf7d96a1d46.webp
│   │   │   │   │   ├── adf8edfa2499.webp
│   │   │   │   │   ├── adfd994e4f82.webp
│   │   │   │   │   ├── ae3a0afd03d6.webp
│   │   │   │   │   ├── ae3d73779c7b.avif
│   │   │   │   │   ├── ae882d8ce43a.webp
│   │   │   │   │   ├── aebf9ed3ff8c.webp
│   │   │   │   │   ├── af36884daabd.webp
│   │   │   │   │   ├── appicon.png
│   │   │   │   │   ├── b0fb7f8e283b.webp
│   │   │   │   │   ├── b11009c7ef50.webp
│   │   │   │   │   ├── b19ae10cceb4.webp
│   │   │   │   │   ├── b297bb748456.webp
│   │   │   │   │   ├── b2d9382d7d25.webp
│   │   │   │   │   ├── b313f25e9555.webp
│   │   │   │   │   ├── b38ae9897a24.webp
│   │   │   │   │   ├── b4075963f3ea.avif
│   │   │   │   │   ├── b52100c3543d.webp
│   │   │   │   │   ├── b59e5f0bcf31.webp
│   │   │   │   │   ├── b6796f65501c.webp
│   │   │   │   │   ├── b705247a692c.avif
│   │   │   │   │   ├── b780a8fc5cd6.webp
│   │   │   │   │   ├── b7b0ebefd429.webp
│   │   │   │   │   ├── b7d7cf7b0178.webp
│   │   │   │   │   ├── b7f485c44678.webp
│   │   │   │   │   ├── b80b2ba12b43.webp
│   │   │   │   │   ├── b82df79a6c37.webp
│   │   │   │   │   ├── b98d9cf0c960.webp
│   │   │   │   │   ├── b9bd16c01625.webp
│   │   │   │   │   ├── ba0bbe5ecb0f.webp
│   │   │   │   │   ├── bae6d57ccc10.avif
│   │   │   │   │   ├── bangaroo_landing.png
│   │   │   │   │   ├── bc935258ecfd.png
│   │   │   │   │   ├── bcac87b20078.webp
│   │   │   │   │   ├── bcaec5981e71.webp
│   │   │   │   │   ├── bcb84ed5b141.png
│   │   │   │   │   ├── bd336d010fe8.webp
│   │   │   │   │   ├── bd9f0f8f3878.webp
│   │   │   │   │   ├── bdcc563dbf4c.webp
│   │   │   │   │   ├── be44a87a5047.webp
│   │   │   │   │   ├── bebff2bb5c12.webp
│   │   │   │   │   ├── bf0993c8f5b9.webp
│   │   │   │   │   ├── bf209ddacea0.webp
│   │   │   │   │   ├── c0127d603335.png
│   │   │   │   │   ├── c1d1266c3e66.png
│   │   │   │   │   ├── c1e841767c85.png
│   │   │   │   │   ├── c281cb8faa15.webp
│   │   │   │   │   ├── c2e0c84ddfd1.webp
│   │   │   │   │   ├── c35f3afa8bdc.webp
│   │   │   │   │   ├── c35fc7a75c08.png
│   │   │   │   │   ├── c364e95c07f1.png
│   │   │   │   │   ├── c40f6a364566.webp
│   │   │   │   │   ├── c495051104e2.webp
│   │   │   │   │   ├── c53396edcd83.webp
│   │   │   │   │   ├── c5c58526517f.webp
│   │   │   │   │   ├── c6f73e1b9ff4.webp
│   │   │   │   │   ├── c7d891e24e81.png
│   │   │   │   │   ├── c80a9bd33c97.webp
│   │   │   │   │   ├── c8139f67a3cc.webp
│   │   │   │   │   ├── c87a96622965.webp
│   │   │   │   │   ├── c87d549c9239.webp
│   │   │   │   │   ├── c8872f76dd70.webp
│   │   │   │   │   ├── c88dc2104e6b.webp
│   │   │   │   │   ├── c8a67b6fe692.webp
│   │   │   │   │   ├── c8ad62ae2de9.webp
│   │   │   │   │   ├── c8b9d4e3a706.png
│   │   │   │   │   ├── ca64ca3ef5cd.png
│   │   │   │   │   ├── ca9fdc8c7bfe.webp
│   │   │   │   │   ├── cb20b3fb0485.webp
│   │   │   │   │   ├── cb490c768bfa.webp
│   │   │   │   │   ├── cc42fedf58c4.webp
│   │   │   │   │   ├── cc568b1b18c2.webp
│   │   │   │   │   ├── cc719c17102f.webp
│   │   │   │   │   ├── cc7fc4d0dea5.webp
│   │   │   │   │   ├── cde0b1d7bc9f.webp
│   │   │   │   │   ├── ce9b496a2ac7.webp
│   │   │   │   │   ├── cef67eb0cda5.webp
│   │   │   │   │   ├── d142bcc08222.avif
│   │   │   │   │   ├── d27bbf4d94be.png
│   │   │   │   │   ├── d2b5c3efe070.webp
│   │   │   │   │   ├── d3b5a51ff085.webp
│   │   │   │   │   ├── d41f964107e3.webp
│   │   │   │   │   ├── d420d20840d0.avif
│   │   │   │   │   ├── d450857bc3b1.webp
│   │   │   │   │   ├── d4aeab4dc17e.webp
│   │   │   │   │   ├── d675656e9ae5.webp
│   │   │   │   │   ├── d7e98d25ab7b.avif
│   │   │   │   │   ├── d8b0028cf929.avif
│   │   │   │   │   ├── d8ddabc9bc0d.webp
│   │   │   │   │   ├── d93e8f8648e2.webp
│   │   │   │   │   ├── d940be3175f5.png
│   │   │   │   │   ├── da1f0b2f8b23.png
│   │   │   │   │   ├── daadba683496.webp
│   │   │   │   │   ├── dbe81ad40e20.webp
│   │   │   │   │   ├── dbe9b47e7b76.webp
│   │   │   │   │   ├── dc0513ee841d.png
│   │   │   │   │   ├── dc09a7507755.webp
│   │   │   │   │   ├── dd45c804a7c0.webp
│   │   │   │   │   ├── ddcfe12e5ad2.avif
│   │   │   │   │   ├── ddf1c5c0cbb7.webp
│   │   │   │   │   ├── ddf2c7e9329f.webp
│   │   │   │   │   ├── de0706c6db2d.webp
│   │   │   │   │   ├── df29a0d62b85.webp
│   │   │   │   │   ├── dfb301ada05d.webp
│   │   │   │   │   ├── e02d5325c45f.webp
│   │   │   │   │   ├── e15b51bdc439.png
│   │   │   │   │   ├── e2a85696d0b9.webp
│   │   │   │   │   ├── e2eb6631f475.avif
│   │   │   │   │   ├── e33a6897910e.webp
│   │   │   │   │   ├── e35e90f2ab2c.webp
│   │   │   │   │   ├── e3a51cae3900.png
│   │   │   │   │   ├── e3e922522d02.webp
│   │   │   │   │   ├── e449b597a5d4.webp
│   │   │   │   │   ├── e483e2a24666.png
│   │   │   │   │   ├── e5117d930853.webp
│   │   │   │   │   ├── e513458b55be.webp
│   │   │   │   │   ├── e5721c4ca155.png
│   │   │   │   │   ├── e5f4f05e28dc.png
│   │   │   │   │   ├── e672708bf9fd.png
│   │   │   │   │   ├── e69ce196ac30.webp
│   │   │   │   │   ├── e81e1004d82d.webp
│   │   │   │   │   ├── e88b2afc3eb2.webp
│   │   │   │   │   ├── e8d07ae38ade.webp
│   │   │   │   │   ├── e98d46b9e395.webp
│   │   │   │   │   ├── ea26d8f27367.webp
│   │   │   │   │   ├── ead6905eda6e.webp
│   │   │   │   │   ├── ebe8167ba8ac.webp
│   │   │   │   │   ├── ecf8db46f907.webp
│   │   │   │   │   ├── ed1947ae5ef9.png
│   │   │   │   │   ├── ed39cc016b0d.webp
│   │   │   │   │   ├── edae2f3a8f32.png
│   │   │   │   │   ├── ee7cc47e7574.webp
│   │   │   │   │   ├── ee9b2a95891e.webp
│   │   │   │   │   ├── eed9eb747857.webp
│   │   │   │   │   ├── ef076bb4f790.webp
│   │   │   │   │   ├── eswatini-map.svg
│   │   │   │   │   ├── f05cb0bbed66.webp
│   │   │   │   │   ├── f065d609a7bd.webp
│   │   │   │   │   ├── f181539ade0d.webp
│   │   │   │   │   ├── f1a65d924e38.png
│   │   │   │   │   ├── f2b12510f61d.webp
│   │   │   │   │   ├── f2fc30cd6425.webp
│   │   │   │   │   ├── f34103a2286c.webp
│   │   │   │   │   ├── f438ea0b1681.webp
│   │   │   │   │   ├── f49a4829a083.webp
│   │   │   │   │   ├── f657f2d17511.webp
│   │   │   │   │   ├── f74567a3ba2c.webp
│   │   │   │   │   ├── f759746df8d5.png
│   │   │   │   │   ├── f880fd40d246.webp
│   │   │   │   │   ├── f892a21b56b8.webp
│   │   │   │   │   ├── fa0f90b0b113.webp
│   │   │   │   │   ├── fa1886f3d8b3.webp
│   │   │   │   │   ├── fa5255143470.webp
│   │   │   │   │   ├── fa883c2614e0.png
│   │   │   │   │   ├── favicon.png
│   │   │   │   │   ├── fb0d8b4692f8.webp
│   │   │   │   │   ├── fba7b95f68a2.webp
│   │   │   │   │   ├── fcabe9515a72.webp
│   │   │   │   │   ├── fd67f3f818c2.webp
│   │   │   │   │   ├── fdb8f62f3963.png
│   │   │   │   │   ├── fdc71099db8f.webp
│   │   │   │   │   ├── fe627430143d.webp
│   │   │   │   │   ├── fecf760a7735.png
│   │   │   │   │   ├── ff87d5b9c20c.webp
│   │   │   │   │   ├── ffcbabbc34e6.webp
│   │   │   │   │   ├── hleng.jpg
│   │   │   │   │   ├── hlengiwe-circle.png
│   │   │   │   │   ├── hlengiwe-removebg-preview.png
│   │   │   │   │   ├── hlengiwe.png
│   │   │   │   │   ├── lamatintr01.png
│   │   │   │   │   ├── lamatintr02.png
│   │   │   │   │   ├── lamattsAMatch_Dark_EN.png
│   │   │   │   │   ├── lamatweb_dark.jpeg
│   │   │   │   │   ├── lamatweb_light.jpeg
│   │   │   │   │   ├── locations.svg
│   │   │   │   │   ├── logo-bl.png
│   │   │   │   │   ├── logo-black.svg
│   │   │   │   │   ├── logo.png
│   │   │   │   │   ├── logo.svg
│   │   │   │   │   ├── nokulunga_comp-removebg-preview.png
│   │   │   │   │   ├── nokulunga_comp.jpg
│   │   │   │   │   ├── sandile-removebg-preview.png
│   │   │   │   │   ├── sandile.png
│   │   │   │   │   ├── sbo_maggz.png
│   │   │   │   │   ├── sibo-circle.png
│   │   │   │   │   ├── sibo.png
│   │   │   │   │   ├── sihle-removebg-preview.png
│   │   │   │   │   ├── social-preview.png
│   │   │   │   │   ├── symbol.svg
│   │   │   │   │   ├── team-about.png
│   │   │   │   │   ├── tiemendo.png
│   │   │   │   │   ├── tiemendo2.png
│   │   │   │   │   ├── trevor.png
│   │   │   │   │   ├── trevor_compressed-removebg-preview.png
│   │   │   │   │   ├── trevor_compressed.jpg
│   │   │   │   │   ├── tsela_nawe_chairperson.JPG
│   │   │   │   │   ├── wordpress_design1.webp
│   │   │   │   │   └── works.webp
│   │   │   │   ├── js/   # 40 files
│   │   │   │   │   ├── about-chunk-runtime.js
│   │   │   │   │   ├── about-team-bio.js
│   │   │   │   │   ├── blog-form-submit.js
│   │   │   │   │   ├── breadcrumbs.js
│   │   │   │   │   ├── bundler_6085.js
│   │   │   │   │   ├── bundler_910-963.js
│   │   │   │   │   ├── chunk_910.js
│   │   │   │   │   ├── chunk_963.js
│   │   │   │   │   ├── consent-engine.js
│   │   │   │   │   ├── contact-breadcrumbs.js
│   │   │   │   │   ├── contact-chunk-910.js
│   │   │   │   │   ├── contact-chunk-963.js
│   │   │   │   │   ├── contact-chunk-runtime.js
│   │   │   │   │   ├── contact-faq-microdata.js
│   │   │   │   │   ├── contact-form-focus.js
│   │   │   │   │   ├── contact-form-submit.js
│   │   │   │   │   ├── contact-jquery.js
│   │   │   │   │   ├── contact-navbar-hide.js
│   │   │   │   │   ├── contact-script-335.js
│   │   │   │   │   ├── contact-script-5278.js
│   │   │   │   │   ├── contact-script-68078.js
│   │   │   │   │   ├── contact-utm-cookies-2.js
│   │   │   │   │   ├── contact-utm-cookies.js
│   │   │   │   │   ├── cursor_main.js
│   │   │   │   │   ├── faq-microdata.js
│   │   │   │   │   ├── google_script1.js
│   │   │   │   │   ├── gsap.js
│   │   │   │   │   ├── home.js
│   │   │   │   │   ├── jquery_3_5_1.js
│   │   │   │   │   ├── navbar-hide.js
│   │   │   │   │   ├── scroll_trigger.js
│   │   │   │   │   ├── svc-about-chunk-runtime.js
│   │   │   │   │   ├── svc-chunk_910.js
│   │   │   │   │   ├── svc-chunk_963.js
│   │   │   │   │   ├── swiper-init.js
│   │   │   │   │   ├── swiper.js
│   │   │   │   │   ├── tagmanager.js
│   │   │   │   │   ├── utm-cookies.js
│   │   │   │   │   ├── webflow-mod.js
│   │   │   │   │   └── works-auto-tabs.js
│   │   │   │   ├── lottie/   # 24 files
│   │   │   │   │   ├── 7_years_in_business.json
│   │   │   │   │   ├── awards_line.json
│   │   │   │   │   ├── comfort_line.json
│   │   │   │   │   ├── eswatini.json
│   │   │   │   │   ├── eswatini.json.bak2
│   │   │   │   │   ├── florida.json
│   │   │   │   │   ├── globally_line.json
│   │   │   │   │   ├── leading_line.json
│   │   │   │   │   ├── london.json
│   │   │   │   │   ├── london.json.bak2
│   │   │   │   │   ├── next_step_line.json
│   │   │   │   │   ├── odessa.json
│   │   │   │   │   ├── our_dna_line.json
│   │   │   │   │   ├── our_values_line.json
│   │   │   │   │   ├── outstanding_digital_products_line.json
│   │   │   │   │   ├── quality_line.json
│   │   │   │   │   ├── result_line.json
│   │   │   │   │   ├── review_platform_line.json
│   │   │   │   │   ├── solutions_line.json
│   │   │   │   │   ├── south-africa.json
│   │   │   │   │   ├── south-africa.json.bak2
│   │   │   │   │   ├── talents_line.json
│   │   │   │   │   ├── together_line.json
│   │   │   │   │   └── warsaw.json
│   │   │   │   ├── svg/   # 325 files
│   │   │   │   │   ├── 003d775387c6.svg
│   │   │   │   │   ├── 0043b7f06974.svg
│   │   │   │   │   ├── 00bc8bd621bb.svg
│   │   │   │   │   ├── 01971fca840f.svg
│   │   │   │   │   ├── 0209c0342768.svg
│   │   │   │   │   ├── 027ae9ddc3b3.svg
│   │   │   │   │   ├── 0347d7a76b7c.svg
│   │   │   │   │   ├── 03db507557a2.svg
│   │   │   │   │   ├── 044180372461.svg
│   │   │   │   │   ├── 05ee12ff058f.svg
│   │   │   │   │   ├── 076bb0e1c5bb.svg
│   │   │   │   │   ├── 076e4d5b58f6.svg
│   │   │   │   │   ├── 08239aacea7c.svg
│   │   │   │   │   ├── 0915dc6a45d8.svg
│   │   │   │   │   ├── 0ae3cec19a8f.svg
│   │   │   │   │   ├── 0b1a73292689.svg
│   │   │   │   │   ├── 0e3443008e28.svg
│   │   │   │   │   ├── 0edbd8f86b04.svg
│   │   │   │   │   ├── 1004a5ce93c6.svg
│   │   │   │   │   ├── 10aedd9dd93a.svg
│   │   │   │   │   ├── 12bf0aa6735a.svg
│   │   │   │   │   ├── 139930ba3b23.svg
│   │   │   │   │   ├── 13dc9a00a5bf.svg
│   │   │   │   │   ├── 13f2dd630ca0.svg
│   │   │   │   │   ├── 1551c4936995.svg
│   │   │   │   │   ├── 15543836249e.svg
│   │   │   │   │   ├── 157c9e6760ff.svg
│   │   │   │   │   ├── 15ad0cf1d6f3.svg
│   │   │   │   │   ├── 17fe04b3104c.svg
│   │   │   │   │   ├── 199d8f48d6d3.svg
│   │   │   │   │   ├── 19ef24981f70.svg
│   │   │   │   │   ├── 1a42f5029071.svg
│   │   │   │   │   ├── 1d26998d6704.svg
│   │   │   │   │   ├── 1f23faf7fa77.svg
│   │   │   │   │   ├── 1f51d358fd07.svg
│   │   │   │   │   ├── 20420160cee9.svg
│   │   │   │   │   ├── 2053fd3a2526.svg
│   │   │   │   │   ├── 225379d6ccf5.svg
│   │   │   │   │   ├── 236833f59d42.svg
│   │   │   │   │   ├── 2525772d6609.svg
│   │   │   │   │   ├── 25d193655f72.svg
│   │   │   │   │   ├── 26014ff27cab.svg
│   │   │   │   │   ├── 274fc258e182.svg
│   │   │   │   │   ├── 276eef631c39.svg
│   │   │   │   │   ├── 27d22424eb34.svg
│   │   │   │   │   ├── 28d4da26a8e4.svg
│   │   │   │   │   ├── 2964a05b9f2c.svg
│   │   │   │   │   ├── 29781d3a00ff.svg
│   │   │   │   │   ├── 2a9f056e04f5.svg
│   │   │   │   │   ├── 2b0c4b38ff27.svg
│   │   │   │   │   ├── 2d2ec4d172e5.svg
│   │   │   │   │   ├── 2d6f60fdebd2.svg
│   │   │   │   │   ├── 2e1fcba65155.svg
│   │   │   │   │   ├── 2f2bb8f8faac.svg
│   │   │   │   │   ├── 2f8be7347b1d.svg
│   │   │   │   │   ├── 301db49f34e5.svg
│   │   │   │   │   ├── 317ffbaf3073.svg
│   │   │   │   │   ├── 323ec8780265.svg
│   │   │   │   │   ├── 334b35030674.svg
│   │   │   │   │   ├── 338f2c411674.svg
│   │   │   │   │   ├── 340d4cf8c35c.svg
│   │   │   │   │   ├── 34653f3ba11b.svg
│   │   │   │   │   ├── 34867e91ce38.svg
│   │   │   │   │   ├── 352bac901585.svg
│   │   │   │   │   ├── 3563e72bcc8d.svg
│   │   │   │   │   ├── 364ddb368a6d.svg
│   │   │   │   │   ├── 36d6718509bb.svg
│   │   │   │   │   ├── 3a631d98b92d.svg
│   │   │   │   │   ├── 3a6fe9cbefa2.svg
│   │   │   │   │   ├── 3af1b491de03.svg
│   │   │   │   │   ├── 3b243b18aba9.svg
│   │   │   │   │   ├── 3b2743026e07.svg
│   │   │   │   │   ├── 3e09366172d8.svg
│   │   │   │   │   ├── 3ea8018e960e.svg
│   │   │   │   │   ├── 3f4329f2cb47.svg
│   │   │   │   │   ├── 3ffc1acfe5fd.svg
│   │   │   │   │   ├── 4144c955a142.svg
│   │   │   │   │   ├── 425962f08365.svg
│   │   │   │   │   ├── 427df469c175.svg
│   │   │   │   │   ├── 438668e720b4.svg
│   │   │   │   │   ├── 438ebeadeaf2.svg
│   │   │   │   │   ├── 43f4db8e4e8d.svg
│   │   │   │   │   ├── 445db1b64680.svg
│   │   │   │   │   ├── 459f57d4b88c.svg
│   │   │   │   │   ├── 45f8bba6b13b.svg
│   │   │   │   │   ├── 46c511ee07ad.svg
│   │   │   │   │   ├── 472e024ff40a.svg
│   │   │   │   │   ├── 48723b8d130a.svg
│   │   │   │   │   ├── 498d494390ad.svg
│   │   │   │   │   ├── 4a360cfec8c8.svg
│   │   │   │   │   ├── 4d4e90e6ec72.svg
│   │   │   │   │   ├── 5003ed116d6d.svg
│   │   │   │   │   ├── 504ea605c42d.svg
│   │   │   │   │   ├── 5053334ca855.svg
│   │   │   │   │   ├── 51184e625a54.svg
│   │   │   │   │   ├── 512519bacd95.svg
│   │   │   │   │   ├── 521dcfa37035.svg
│   │   │   │   │   ├── 52cbe6dd1c89.svg
│   │   │   │   │   ├── 534dd8862359.svg
│   │   │   │   │   ├── 536dc86a2af2.svg
│   │   │   │   │   ├── 53cb2b57de00.svg
│   │   │   │   │   ├── 543896ada3eb.svg
│   │   │   │   │   ├── 5468b8d3956b.svg
│   │   │   │   │   ├── 54d513b4ab00.svg
│   │   │   │   │   ├── 55c892bc24b3.svg
│   │   │   │   │   ├── 56083a42aa85.svg
│   │   │   │   │   ├── 56b925692c2b.svg
│   │   │   │   │   ├── 5883fc23452c.svg
│   │   │   │   │   ├── 594e417580bc.svg
│   │   │   │   │   ├── 597c91377acd.svg
│   │   │   │   │   ├── 5a9e0ff7edd5.svg
│   │   │   │   │   ├── 5b4a44d6825d.svg
│   │   │   │   │   ├── 5bdf071ef7cc.svg
│   │   │   │   │   ├── 5ce354af1025.svg
│   │   │   │   │   ├── 5cebcf663dc0.svg
│   │   │   │   │   ├── 5db0099cf39f.svg
│   │   │   │   │   ├── 5f13771c9b01.svg
│   │   │   │   │   ├── 5fa60495b587.svg
│   │   │   │   │   ├── 60d07b59b712.svg
│   │   │   │   │   ├── 62168f0e28b3.svg
│   │   │   │   │   ├── 6322dffb4ea6.svg
│   │   │   │   │   ├── 635bed199f98.svg
│   │   │   │   │   ├── 6536c825bfdd.svg
│   │   │   │   │   ├── 65ac9062215b.svg
│   │   │   │   │   ├── 65b7817c6f58.svg
│   │   │   │   │   ├── 65ba1c734cd0.svg
│   │   │   │   │   ├── 661d3328d433.svg
│   │   │   │   │   ├── 6815e99ae612.svg
│   │   │   │   │   ├── 6a9e85e2df0d.svg
│   │   │   │   │   ├── 6aaccefddc51.svg
│   │   │   │   │   ├── 6b06a6717d90.svg
│   │   │   │   │   ├── 6bbe13038d69.svg
│   │   │   │   │   ├── 6dbe85cc7aff.svg
│   │   │   │   │   ├── 6ebe43ba8fbb.svg
│   │   │   │   │   ├── 6ed936f5424d.svg
│   │   │   │   │   ├── 6fa817d306eb.svg
│   │   │   │   │   ├── 6ffc5b01e932.svg
│   │   │   │   │   ├── 7058c0a24c21.svg
│   │   │   │   │   ├── 70e780f1a6f1.svg
│   │   │   │   │   ├── 712203698000.svg
│   │   │   │   │   ├── 7129a239abce.svg
│   │   │   │   │   ├── 715de10ddc97.svg
│   │   │   │   │   ├── 721141fe771d.svg
│   │   │   │   │   ├── 750e54bec7d7.svg
│   │   │   │   │   ├── 7729acab9fd1.svg
│   │   │   │   │   ├── 773fb0a675c3.svg
│   │   │   │   │   ├── 77573e5f8e86.svg
│   │   │   │   │   ├── 78789beaf65e.svg
│   │   │   │   │   ├── 787c51630590.svg
│   │   │   │   │   ├── 78fecf7ade98.svg
│   │   │   │   │   ├── 7907985dfce5.svg
│   │   │   │   │   ├── 79b31f8a586a.svg
│   │   │   │   │   ├── 79b9262b42ed.svg
│   │   │   │   │   ├── 7c702a18d0e4.svg
│   │   │   │   │   ├── 7c7f118c4bb0.svg
│   │   │   │   │   ├── 7db48e90f3d5.svg
│   │   │   │   │   ├── 7e2aeda8f636.svg
│   │   │   │   │   ├── 7f03d58c6a06.svg
│   │   │   │   │   ├── 7f33b3327644.svg
│   │   │   │   │   ├── 7f8e2080bc09.svg
│   │   │   │   │   ├── 7fd11c259ae5.svg
│   │   │   │   │   ├── 7fe66fb7c738.svg
│   │   │   │   │   ├── 80971a79587d.svg
│   │   │   │   │   ├── 809847bc4122.svg
│   │   │   │   │   ├── 8147a8cb7ad7.svg
│   │   │   │   │   ├── 817c48be55fe.svg
│   │   │   │   │   ├── 8335c4c93575.svg
│   │   │   │   │   ├── 8492f60af8fe.svg
│   │   │   │   │   ├── 84d60b67452a.svg
│   │   │   │   │   ├── 8590fd63b2a0.svg
│   │   │   │   │   ├── 85da5bf5c455.svg
│   │   │   │   │   ├── 8929b23064a8.svg
│   │   │   │   │   ├── 8963c5a27cec.svg
│   │   │   │   │   ├── 898eea440ed1.svg
│   │   │   │   │   ├── 89c2fa5c646e.svg
│   │   │   │   │   ├── 8a79dc79efce.svg
│   │   │   │   │   ├── 8b9a074eb619.svg
│   │   │   │   │   ├── 8bd0fc7adf3c.svg
│   │   │   │   │   ├── 8d3ed5b31bcd.svg
│   │   │   │   │   ├── 8d40eb2eb3c5.svg
│   │   │   │   │   ├── 8e4b78e514f0.svg
│   │   │   │   │   ├── 8e4d0c4c9131.svg
│   │   │   │   │   ├── 8f317fa19a70.svg
│   │   │   │   │   ├── 90e5edf92f7e.svg
│   │   │   │   │   ├── 9279628f0ddb.svg
│   │   │   │   │   ├── 937e100e2aa5.svg
│   │   │   │   │   ├── 93c8054a664e.svg
│   │   │   │   │   ├── 93d4d10d2ee3.svg
│   │   │   │   │   ├── 93e5b40861c5.svg
│   │   │   │   │   ├── 94574bb5103d.svg
│   │   │   │   │   ├── 94ab3314fa9b.svg
│   │   │   │   │   ├── 959f8a2e87c0.svg
│   │   │   │   │   ├── 975ec908d824.svg
│   │   │   │   │   ├── 98467427aa15.svg
│   │   │   │   │   ├── 98eb9ee17ac7.svg
│   │   │   │   │   ├── 9990b019b7e2.svg
│   │   │   │   │   ├── 99c6b9c86094.svg
│   │   │   │   │   ├── 9c48e6379e1a.svg
│   │   │   │   │   ├── 9c9c06da587b.svg
│   │   │   │   │   ├── 9eb6b95c5afb.svg
│   │   │   │   │   ├── 9f9ef2998a89.svg
│   │   │   │   │   ├── a0061ad96db0.svg
│   │   │   │   │   ├── a084dd100ca7.svg
│   │   │   │   │   ├── a0f0b1467b4c.svg
│   │   │   │   │   ├── a14dc6de36be.svg
│   │   │   │   │   ├── a3410824bf49.svg
│   │   │   │   │   ├── a5008299f4aa.svg
│   │   │   │   │   ├── a53132b5176b.svg
│   │   │   │   │   ├── a5ac569afada.svg
│   │   │   │   │   ├── a5afa6167094.svg
│   │   │   │   │   ├── a69ee84a5ea1.svg
│   │   │   │   │   ├── a706b3627fda.svg
│   │   │   │   │   ├── a74eb45b9b93.svg
│   │   │   │   │   ├── a8badf03e8f4.svg
│   │   │   │   │   ├── a8c3d7180ba1.svg
│   │   │   │   │   ├── a94085301c2c.svg
│   │   │   │   │   ├── a9bb972dd9ab.svg
│   │   │   │   │   ├── ab802aa5ba70.svg
│   │   │   │   │   ├── abf9efbeceb7.svg
│   │   │   │   │   ├── aca1668ce307.svg
│   │   │   │   │   ├── acad577834ed.svg
│   │   │   │   │   ├── acdabe5def65.svg
│   │   │   │   │   ├── acdef5b65dcd.svg
│   │   │   │   │   ├── ad3ba62ae7ae.svg
│   │   │   │   │   ├── adbd31d97b41.svg
│   │   │   │   │   ├── adce07752166.svg
│   │   │   │   │   ├── aea3df339da7.svg
│   │   │   │   │   ├── aed00bc900e7.svg
│   │   │   │   │   ├── af401e402025.svg
│   │   │   │   │   ├── afba96e760ff.svg
│   │   │   │   │   ├── b032ee667c32.svg
│   │   │   │   │   ├── b33c631efc73.svg
│   │   │   │   │   ├── b39c2623dd00.svg
│   │   │   │   │   ├── b3c91dc6cf3f.svg
│   │   │   │   │   ├── b695f956ea53.svg
│   │   │   │   │   ├── b6f0f63d4b33.svg
│   │   │   │   │   ├── b725052467b7.svg
│   │   │   │   │   ├── b8a528fef930.svg
│   │   │   │   │   ├── b9e13ae4cc30.svg
│   │   │   │   │   ├── badc2a5e5dbd.svg
│   │   │   │   │   ├── bb22ba4e8fc9.svg
│   │   │   │   │   ├── bb35aad32ac8.svg
│   │   │   │   │   ├── bbc786c91b45.svg
│   │   │   │   │   ├── bda9a64ad475.svg
│   │   │   │   │   ├── bde01fc097e7.svg
│   │   │   │   │   ├── be3ece977048.svg
│   │   │   │   │   ├── bf5a874ce273.svg
│   │   │   │   │   ├── bf9acbc06340.svg
│   │   │   │   │   ├── c178101a0056.svg
│   │   │   │   │   ├── c6333b158292.svg
│   │   │   │   │   ├── c736e733dc6b.svg
│   │   │   │   │   ├── c752fb9fab10.svg
│   │   │   │   │   ├── c89fc013a229.svg
│   │   │   │   │   ├── ca5b68b5cb18.svg
│   │   │   │   │   ├── cd339ece1ca3.svg
│   │   │   │   │   ├── cd427f83935c.svg
│   │   │   │   │   ├── cda33b8b33ca.svg
│   │   │   │   │   ├── ce278ec55b61.svg
│   │   │   │   │   ├── cf9e20283f05.svg
│   │   │   │   │   ├── d0417b628e2c.svg
│   │   │   │   │   ├── d096f0209fc5.svg
│   │   │   │   │   ├── d0a6f0d88c00.svg
│   │   │   │   │   ├── d2b7c937a229.svg
│   │   │   │   │   ├── d2d54a6a15ea.svg
│   │   │   │   │   ├── d2e1b8f464bc.svg
│   │   │   │   │   ├── d317cb935c76.svg
│   │   │   │   │   ├── d365bb93c775.svg
│   │   │   │   │   ├── d4a32f72dbe6.svg
│   │   │   │   │   ├── d623f9d2d7d9.svg
│   │   │   │   │   ├── d73207a7822f.svg
│   │   │   │   │   ├── d84ababf7dce.svg
│   │   │   │   │   ├── d8525ca52c18.svg
│   │   │   │   │   ├── d9c7f1364e3d.svg
│   │   │   │   │   ├── da1e9c97957f.svg
│   │   │   │   │   ├── da3a2f25195d.svg
│   │   │   │   │   ├── dac157eab8a5.svg
│   │   │   │   │   ├── dafd685580d2.svg
│   │   │   │   │   ├── de9fbcb8d7bf.svg
│   │   │   │   │   ├── dee265eaf127.svg
│   │   │   │   │   ├── df9e4e278734.svg
│   │   │   │   │   ├── dfd72576ba37.svg
│   │   │   │   │   ├── e06b3cd0fd99.svg
│   │   │   │   │   ├── e08177d511d3.svg
│   │   │   │   │   ├── e13465ad7bc7.svg
│   │   │   │   │   ├── e16031053b2e.svg
│   │   │   │   │   ├── e1c35c052d3c.svg
│   │   │   │   │   ├── e2132c3fe1b8.svg
│   │   │   │   │   ├── e2bd7993355b.svg
│   │   │   │   │   ├── e419c32947d6.svg
│   │   │   │   │   ├── e4e80320771b.svg
│   │   │   │   │   ├── e512ea30c538.svg
│   │   │   │   │   ├── e6b8e33ec89f.svg
│   │   │   │   │   ├── e73fe1644b8a.svg
│   │   │   │   │   ├── e77d835709c2.svg
│   │   │   │   │   ├── e8087b2b2ae9.svg
│   │   │   │   │   ├── e9243c94c840.svg
│   │   │   │   │   ├── eaaa5cb2d0a4.svg
│   │   │   │   │   ├── ed6a8f3642ba.svg
│   │   │   │   │   ├── ef20b361a0fd.svg
│   │   │   │   │   ├── ef56856b33cd.svg
│   │   │   │   │   ├── ef7f3ecf0719.svg
│   │   │   │   │   ├── efce194a8944.svg
│   │   │   │   │   ├── eswatini.svg
│   │   │   │   │   ├── f0d2d64f35b1.svg
│   │   │   │   │   ├── f158d6a13494.svg
│   │   │   │   │   ├── f15b8d841d40.svg
│   │   │   │   │   ├── f1bed856b174.svg
│   │   │   │   │   ├── f2076b7d515a.svg
│   │   │   │   │   ├── f2c518e12cae.svg
│   │   │   │   │   ├── f3ce0e3fcf1f.svg
│   │   │   │   │   ├── f502b35abe00.svg
│   │   │   │   │   ├── f526fb418e35.svg
│   │   │   │   │   ├── f54efc86621d.svg
│   │   │   │   │   ├── f691a117709a.svg
│   │   │   │   │   ├── f6b1cc175b9d.svg
│   │   │   │   │   ├── f701ee722c63.svg
│   │   │   │   │   ├── f8ef4c5c5083.svg
│   │   │   │   │   ├── f8fb6bfff1d0.svg
│   │   │   │   │   ├── f9fc74bfbaca.svg
│   │   │   │   │   ├── fb4c8bbc0321.svg
│   │   │   │   │   ├── fc207d9c5a12.svg
│   │   │   │   │   ├── ffbecfd791d2.svg
│   │   │   │   │   ├── logo.svg
│   │   │   │   │   ├── south-africa.svg
│   │   │   │   │   └── united-kingdom.svg
│   │   │   │   └── vid/   # 2 files
│   │   │   │       ├── hero.mp4
│   │   │   │       └── hero_light.mp4
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── seed-cms.cjs
│   │   │   │   └── xss-probe.mjs
│   │   │   ├── supabase/   # 6 files, 2 dirs
│   │   │   │   ├── .temp/   # 1 files
│   │   │   │   │   └── cli-latest
│   │   │   │   ├── migrations/   # 3 files
│   │   │   │   │   ├── 20260825144951_cms_init.sql
│   │   │   │   │   ├── 20260825144953_cms_rls_hardening.sql
│   │   │   │   │   └── 20260825145833_cms_advisor_fixes.sql
│   │   │   │   ├── .gitignore
│   │   │   │   └── config.toml
│   │   │   ├── tests/   # 1 files
│   │   │   │   └── intake-proxy.test.ts
│   │   │   ├── .env.example
│   │   │   ├── .gitignore
│   │   │   ├── Dockerfile
│   │   │   ├── README.md
│   │   │   ├── eslint.config.mjs
│   │   │   ├── next.config.ts
│   │   │   ├── package.json
│   │   │   ├── pnpm-lock.yaml
│   │   │   ├── postcss.config.mjs
│   │   │   ├── proxy.ts
│   │   │   └── tsconfig.json
│   │   ├── minerva-assets/   # 21 files, 4 dirs
│   │   │   ├── app/   # 7 files, 3 dirs
│   │   │   │   ├── api/   # 2 files, 2 dirs
│   │   │   │   │   ├── objects/   # 1 files
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   └── publish/   # 1 files
│   │   │   │   │       └── route.ts
│   │   │   │   ├── health/   # 1 files
│   │   │   │   │   └── route.ts
│   │   │   │   ├── releases/   # 2 files, 2 dirs
│   │   │   │   │   ├── [...key]/   # 1 files
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   └── channels/   # 1 files, 1 dirs
│   │   │   │   │       └── [channel]/   # 1 files
│   │   │   │   │           └── route.ts
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── lib/   # 4 files
│   │   │   │   ├── auth.ts
│   │   │   │   ├── protocol.ts
│   │   │   │   ├── storage.ts
│   │   │   │   └── writer.ts
│   │   │   ├── public/
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── publish.mjs
│   │   │   │   └── smoke.mjs
│   │   │   ├── .env.example
│   │   │   ├── .gitignore
│   │   │   ├── README.md
│   │   │   ├── eslint.config.mjs
│   │   │   ├── next.config.ts
│   │   │   ├── package.json
│   │   │   ├── postcss.config.mjs
│   │   │   └── tsconfig.json
│   │   ├── portal/   # 104 files, 4 dirs
│   │   │   ├── app/   # 83 files, 20 dirs
│   │   │   │   ├── .well-known/   # 1 files, 1 dirs
│   │   │   │   │   └── jwks.json/   # 1 files
│   │   │   │   │       └── route.ts
│   │   │   │   ├── api/   # 37 files, 9 dirs
│   │   │   │   │   ├── agents/   # 1 files
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   ├── anonymous/   # 5 files, 4 dirs
│   │   │   │   │   │   ├── create/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── promotion-intent/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── promotion-status/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── token/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   └── _lib.ts
│   │   │   │   │   ├── billing/   # 12 files, 5 dirs
│   │   │   │   │   │   ├── auto-top-up/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── charge/   # 2 files, 1 dirs
│   │   │   │   │   │   │   ├── [id]/   # 1 files
│   │   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── paystack/   # 4 files, 3 dirs
│   │   │   │   │   │   │   ├── checkout/   # 1 files
│   │   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   │   ├── subscription/   # 2 files, 1 dirs
│   │   │   │   │   │   │   │   ├── cancel/   # 1 files
│   │   │   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   │   └── webhook/   # 1 files
│   │   │   │   │   │   │       └── route.ts
│   │   │   │   │   │   ├── state/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   └── subscription/   # 4 files, 3 dirs
│   │   │   │   │   │       ├── pending-change/   # 1 files
│   │   │   │   │   │       │   └── route.ts
│   │   │   │   │   │       ├── preview/   # 1 files
│   │   │   │   │   │       │   └── route.ts
│   │   │   │   │   │       ├── upgrade/   # 1 files
│   │   │   │   │   │       │   └── route.ts
│   │   │   │   │   │       └── route.ts
│   │   │   │   │   ├── contact-sales/   # 1 files
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   ├── health/   # 1 files
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   ├── nous/   # 1 files, 1 dirs
│   │   │   │   │   │   └── recommended-models/   # 1 files
│   │   │   │   │   │       └── route.ts
│   │   │   │   │   ├── oauth/   # 2 files, 2 dirs
│   │   │   │   │   │   ├── account/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   └── token/   # 1 files
│   │   │   │   │   │       └── route.ts
│   │   │   │   │   ├── portal/   # 10 files, 7 dirs
│   │   │   │   │   │   ├── device/   # 3 files, 3 dirs
│   │   │   │   │   │   │   ├── approve/   # 1 files
│   │   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   │   ├── poll/   # 1 files
│   │   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   │   └── start/   # 1 files
│   │   │   │   │   │   │       └── route.ts
│   │   │   │   │   │   ├── guest/   # 1 files, 1 dirs
│   │   │   │   │   │   │   └── mint/   # 1 files
│   │   │   │   │   │   │       └── route.ts
│   │   │   │   │   │   ├── keys/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── members/   # 2 files, 1 dirs
│   │   │   │   │   │   │   ├── [id]/   # 1 files
│   │   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── models/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   ├── plans/   # 1 files
│   │   │   │   │   │   │   └── route.ts
│   │   │   │   │   │   └── session/   # 1 files
│   │   │   │   │   │       └── route.ts
│   │   │   │   │   └── v1/   # 4 files, 1 dirs
│   │   │   │   │       └── intake/   # 4 files, 2 dirs
│   │   │   │   │           ├── [id]/   # 1 files, 1 dirs
│   │   │   │   │           │   └── ack/   # 1 files
│   │   │   │   │           │       └── route.ts
│   │   │   │   │           ├── queued/   # 1 files
│   │   │   │   │           │   └── route.ts
│   │   │   │   │           ├── _lib.ts
│   │   │   │   │           └── route.ts
│   │   │   │   ├── api-docs/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── auth/   # 1 files, 1 dirs
│   │   │   │   │   └── callback/   # 1 files
│   │   │   │   │       └── route.ts
│   │   │   │   ├── components/   # 8 files
│   │   │   │   │   ├── account-button.tsx
│   │   │   │   │   ├── auth-card.tsx
│   │   │   │   │   ├── desktop-rail.tsx
│   │   │   │   │   ├── footer.tsx
│   │   │   │   │   ├── getting-started.tsx
│   │   │   │   │   ├── models-table.tsx
│   │   │   │   │   ├── sidebar.tsx
│   │   │   │   │   └── topbar.tsx
│   │   │   │   ├── device/   # 2 files
│   │   │   │   │   ├── device-approve.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── download/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── help/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── lib/   # 10 files
│   │   │   │   │   ├── account-display.ts
│   │   │   │   │   ├── agency-billing.ts
│   │   │   │   │   ├── billing-unavailable.ts
│   │   │   │   │   ├── members-server.ts
│   │   │   │   │   ├── members.ts
│   │   │   │   │   ├── oauth-jwt.ts
│   │   │   │   │   ├── paystack.ts
│   │   │   │   │   ├── plans.ts
│   │   │   │   │   ├── supabase-browser.ts
│   │   │   │   │   └── supabase-server.ts
│   │   │   │   ├── login/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── manage-subscription/   # 2 files
│   │   │   │   │   ├── manage-client.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── minerva/   # 2 files
│   │   │   │   │   ├── minerva-connect.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── models/   # 2 files
│   │   │   │   │   ├── models-client.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── oauth/   # 2 files, 2 dirs
│   │   │   │   │   ├── authorize/   # 1 files
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   └── consent/   # 1 files
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── paystack/   # 1 files, 1 dirs
│   │   │   │   │   └── callback/   # 1 files
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── plans/   # 3 files
│   │   │   │   │   ├── agency-card.tsx
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── plans-grid.tsx
│   │   │   │   ├── privacy/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── signup/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── team/   # 2 files
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── team-client.tsx
│   │   │   │   ├── terms/   # 1 files
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── globals.css
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── public/   # 5 files, 2 dirs
│   │   │   │   ├── fonts/   # 2 files
│   │   │   │   │   ├── RulesCompressed-Medium.woff2
│   │   │   │   │   └── RulesCompressed-Regular.woff2
│   │   │   │   └── placeholders/   # 3 files
│   │   │   │       ├── Minerva.jpg
│   │   │   │       ├── images.jpg
│   │   │   │       └── img_7895.jpg
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── create-paystack-plans.ts
│   │   │   ├── tests/   # 5 files
│   │   │   │   ├── account.test.ts
│   │   │   │   ├── fake-intake-admin.ts
│   │   │   │   ├── intake.test.ts
│   │   │   │   ├── members.test.ts
│   │   │   │   └── paystack.test.ts
│   │   │   ├── .env.example
│   │   │   ├── .gitignore
│   │   │   ├── Dockerfile
│   │   │   ├── README.md
│   │   │   ├── eslint.config.mjs
│   │   │   ├── next.config.ts
│   │   │   ├── package.json
│   │   │   ├── postcss.config.mjs
│   │   │   ├── proxy.ts
│   │   │   └── tsconfig.json
│   │   ├── router/   # 35 files, 5 dirs
│   │   │   ├── .wrangler/
│   │   │   │   └── tmp/
│   │   │   ├── api/   # 1 files
│   │   │   │   └── [[...route]].ts
│   │   │   ├── public/   # 1 files
│   │   │   │   └── robots.txt
│   │   │   ├── src/   # 16 files
│   │   │   │   ├── after.ts
│   │   │   │   ├── app.ts
│   │   │   │   ├── catalog.ts
│   │   │   │   ├── embeddings.ts
│   │   │   │   ├── gates.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── ledger.ts
│   │   │   │   ├── live-models.ts
│   │   │   │   ├── member-quota.ts
│   │   │   │   ├── pricing.ts
│   │   │   │   ├── stub.ts
│   │   │   │   ├── tenant.ts
│   │   │   │   ├── upstream-keys.ts
│   │   │   │   ├── upstream.ts
│   │   │   │   ├── velocity.ts
│   │   │   │   └── worker.ts
│   │   │   ├── tests/   # 11 files
│   │   │   │   ├── billing-tiers.test.ts
│   │   │   │   ├── catalog.test.ts
│   │   │   │   ├── cors.test.ts
│   │   │   │   ├── embeddings.test.ts
│   │   │   │   ├── gates.test.ts
│   │   │   │   ├── live-models.test.ts
│   │   │   │   ├── pricing.test.ts
│   │   │   │   ├── upstream-keys.test.ts
│   │   │   │   ├── upstream.test.ts
│   │   │   │   ├── velocity.test.ts
│   │   │   │   └── vercel.test.ts
│   │   │   ├── Dockerfile
│   │   │   ├── README.md
│   │   │   ├── package.json
│   │   │   ├── tsconfig.json
│   │   │   ├── vercel.json
│   │   │   └── wrangler.toml
│   │   ├── web/   # 145 files, 4 dirs
│   │   │   ├── app/   # 7 files, 1 dirs
│   │   │   │   ├── (landing)/   # 4 files
│   │   │   │   │   ├── apis-mechanica.css
│   │   │   │   │   ├── landing.css
│   │   │   │   │   ├── layout.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── favicon.ico
│   │   │   │   ├── globals.css
│   │   │   │   └── layout.tsx
│   │   │   ├── components/   # 8 files, 1 dirs
│   │   │   │   └── landing/   # 8 files
│   │   │   │       ├── ApisMechanica.tsx
│   │   │   │       ├── CustomCursor.tsx
│   │   │   │       ├── HomeCarousel.tsx
│   │   │   │       ├── LandingExperience.tsx
│   │   │   │       ├── LoaderOverlay.tsx
│   │   │   │       ├── ScrambleLabel.tsx
│   │   │   │       ├── StaticChrome.tsx
│   │   │   │       └── scramble.ts
│   │   │   ├── lib/   # 1 files, 1 dirs
│   │   │   │   └── landing/   # 1 files
│   │   │   │       └── works.ts
│   │   │   ├── public/   # 121 files, 3 dirs
│   │   │   │   ├── fonts/   # 2 files, 1 dirs
│   │   │   │   │   └── landing/   # 2 files
│   │   │   │   │       ├── ABCArizonaMixVariable.woff2
│   │   │   │   │       └── ABCFavoritVariable.woff2
│   │   │   │   ├── img/   # 109 files, 2 dirs
│   │   │   │   │   ├── branding/   # 1 files
│   │   │   │   │   │   └── logo.svg
│   │   │   │   │   └── landing/   # 108 files, 1 dirs
│   │   │   │   │       ├── 3D-icons/   # 99 files, 33 dirs
│   │   │   │   │       │   ├── blender/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── bookmark/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── calculator/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── calendar/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── calender/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── call-missed/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── chart/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── chat-bubble/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── chat-text/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── computer/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── credit-card/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── cube/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── explorer/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── figma/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── file-text/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── folder/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── folder-fav/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── frankenstein/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── locker/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── mail/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── map-pin/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── notebook/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── notify-heart/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── picture/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── puzzle/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── setting/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── shield/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── target/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── text/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── travel/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── video-cam/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   ├── wifi/   # 3 files
│   │   │   │   │       │   │   ├── dynamic.png
│   │   │   │   │       │   │   ├── front.png
│   │   │   │   │       │   │   └── iso.png
│   │   │   │   │       │   └── zoom/   # 3 files
│   │   │   │   │       │       ├── dynamic.png
│   │   │   │   │       │       ├── front.png
│   │   │   │   │       │       └── iso.png
│   │   │   │   │       ├── bdk.jpg
│   │   │   │   │       ├── cipher-logo-ref.png
│   │   │   │   │       ├── counter-culture.png
│   │   │   │   │       ├── evidens-de-beaute.jpg
│   │   │   │   │       ├── marly.jpg
│   │   │   │   │       ├── og.png
│   │   │   │   │       ├── the-dazzling.jpg
│   │   │   │   │       ├── the-ultimate-shield.jpg
│   │   │   │   │       └── unekual.webp
│   │   │   │   └── vid/   # 10 files, 1 dirs
│   │   │   │       └── landing/   # 10 files
│   │   │   │           ├── dualis.mp4
│   │   │   │           ├── edb-gamme-extreme.mp4
│   │   │   │           ├── edb-gamme-extreme_2.mp4
│   │   │   │           ├── lg.mp4
│   │   │   │           ├── marly-shoot-studio.mp4
│   │   │   │           ├── the-circle copy.mp4
│   │   │   │           ├── the-circle.mp4
│   │   │   │           ├── the-circle_2.mp4
│   │   │   │           ├── the-circle_3.mp4
│   │   │   │           └── thedazzling-movie-capsules.mp4
│   │   │   ├── .gitignore
│   │   │   ├── Dockerfile
│   │   │   ├── README.md
│   │   │   ├── eslint.config.mjs
│   │   │   ├── next.config.ts
│   │   │   ├── package.json
│   │   │   ├── postcss.config.mjs
│   │   │   └── tsconfig.json
│   │   └── welcome-api/   # 14 files, 5 dirs
│   │       ├── .wrangler/
│   │       │   └── tmp/
│   │       ├── api/   # 1 files
│   │       │   └── [[...route]].ts
│   │       ├── public/   # 1 files
│   │       │   └── robots.txt
│   │       ├── scripts/   # 1 files
│   │       │   └── smoke.mjs
│   │       ├── src/   # 4 files
│   │       │   ├── app.ts
│   │       │   ├── index.ts
│   │       │   ├── policy.ts
│   │       │   └── worker.ts
│   │       ├── .env.example
│   │       ├── Dockerfile
│   │       ├── README.md
│   │       ├── package.json
│   │       ├── tsconfig.json
│   │       ├── vercel.json
│   │       └── wrangler.toml
│   ├── packages/   # 67 files, 3 dirs
│   │   ├── billing/   # 5 files, 1 dirs
│   │   │   ├── src/   # 2 files
│   │   │   │   ├── keys.ts
│   │   │   │   └── plans.ts
│   │   │   ├── index.ts
│   │   │   ├── package.json
│   │   │   └── tsconfig.json
│   │   ├── database/   # 61 files, 3 dirs
│   │   │   ├── migrations/   # 45 files
│   │   │   │   ├── 001_init.sql
│   │   │   │   ├── 002_ips_scores.sql
│   │   │   │   ├── 003_allow_null_client_org.sql
│   │   │   │   ├── 004_role_filtered_match.sql
│   │   │   │   ├── 005_eval_golden_cases.sql
│   │   │   │   ├── 006_eval_thresholds.sql
│   │   │   │   ├── 007_eval_golden_fix.sql
│   │   │   │   ├── 008_validation_passports.sql
│   │   │   │   ├── 009_system_config.sql
│   │   │   │   ├── 010_rls_review_fixes.sql
│   │   │   │   ├── 011_context_streams.sql
│   │   │   │   ├── 012_streams_channel_pause.sql
│   │   │   │   ├── 013_streams_hardening.sql
│   │   │   │   ├── 014_change_orders.sql
│   │   │   │   ├── 015_prd_audits.sql
│   │   │   │   ├── 016_launch_kits.sql
│   │   │   │   ├── 017_launch_kit_surveys.sql
│   │   │   │   ├── 018_retention_dna.sql
│   │   │   │   ├── 019_sprint_demos.sql
│   │   │   │   ├── 020_admin_control.sql
│   │   │   │   ├── 022_agency_tenancy.sql
│   │   │   │   ├── 023_agency_streams.sql
│   │   │   │   ├── 023_operator_console.sql
│   │   │   │   ├── 024_agency_billing.sql
│   │   │   │   ├── 025_user_onboarding.sql
│   │   │   │   ├── 026_profiles_role_guard_service.sql
│   │   │   │   ├── 027_agency_memberships_identity.sql
│   │   │   │   ├── 028_membership_id_default.sql
│   │   │   │   ├── 029_plan_catalog.sql
│   │   │   │   ├── 030_billing_reprice.sql
│   │   │   │   ├── 031_credits_ledger.sql
│   │   │   │   ├── 032_zar_default.sql
│   │   │   │   ├── 033_agency_subscriptions_member_read.sql
│   │   │   │   ├── 034_portal_tiers.sql
│   │   │   │   ├── 035_portal_device_codes.sql
│   │   │   │   ├── 036_portal_guest_mints.sql
│   │   │   │   ├── 037_portal_agents.sql
│   │   │   │   ├── 038_portal_anon_grants.sql
│   │   │   │   ├── 039_portal_oauth.sql
│   │   │   │   ├── 040_portal_contact_requests.sql
│   │   │   │   ├── 041_portal_intake_submissions.sql
│   │   │   │   ├── 042_portal_intake_phone.sql
│   │   │   │   ├── 043_member_spend_allowances.sql
│   │   │   │   ├── 044_paystack_billing.sql
│   │   │   │   └── 045_zar_tier_seeds.sql
│   │   │   ├── scripts/   # 8 files
│   │   │   │   ├── add-operator.mjs
│   │   │   │   ├── check-rows.mjs
│   │   │   │   ├── migrate.mjs
│   │   │   │   ├── seed.mjs
│   │   │   │   ├── test-db.mjs
│   │   │   │   ├── test-migrate.mjs
│   │   │   │   ├── verify-agency-rls.mjs
│   │   │   │   └── verify-rls.mjs
│   │   │   ├── src/   # 4 files
│   │   │   │   ├── client.ts
│   │   │   │   ├── health.ts
│   │   │   │   ├── rpc.ts
│   │   │   │   └── types.ts
│   │   │   ├── debug-seed.cjs
│   │   │   ├── index.ts
│   │   │   ├── package.json
│   │   │   └── tsconfig.json
│   │   └── ui/   # 1 files
│   │       └── package.json
│   ├── .gitignore
│   ├── AGENTS.md
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── pnpm-workspace.yaml
│   └── turbo.json
├── native/   # 5 files, 1 dirs
│   └── fts5_cjk/   # 5 files, 1 dirs
│       ├── vendor/   # 2 files
│       │   ├── sqlite3.h
│       │   └── sqlite3ext.h
│       ├── README.md
│       ├── build.sh
│       └── fts5_cjk.c
├── nix/   # 24 files, 1 dirs
│   ├── tests/   # 2 files
│   │   ├── agent-references.py
│   │   └── desktop-backend.py
│   ├── checks.nix
│   ├── configMergeScript.nix
│   ├── desktop.nix
│   ├── devShell.nix
│   ├── hermes-agent.nix
│   ├── homeManagerModules.nix
│   ├── icons.nix
│   ├── lib.nix
│   ├── moduleCommon.nix
│   ├── nixosModules.nix
│   ├── node-gyp-11-4-0-package-lock.json
│   ├── node-gyp-11-4-0.nix
│   ├── npm-pinned.nix
│   ├── overlays.nix
│   ├── packages.nix
│   ├── pm-packages.nix
│   ├── pm-runtime.nix
│   ├── python.nix
│   ├── pythonLock.nix
│   ├── sandbox.nix
│   ├── tui.nix
│   └── web.nix
├── optional-mcps/   # 65 files, 65 dirs
│   ├── airtable/   # 1 files
│   │   └── manifest.yaml
│   ├── algolia/   # 1 files
│   │   └── manifest.yaml
│   ├── alltrails/   # 1 files
│   │   └── manifest.yaml
│   ├── amplitude/   # 1 files
│   │   └── manifest.yaml
│   ├── asana/   # 1 files
│   │   └── manifest.yaml
│   ├── atlassian/   # 1 files
│   │   └── manifest.yaml
│   ├── attio/   # 1 files
│   │   └── manifest.yaml
│   ├── aws-knowledge/   # 1 files
│   │   └── manifest.yaml
│   ├── betterstack/   # 1 files
│   │   └── manifest.yaml
│   ├── buildkite/   # 1 files
│   │   └── manifest.yaml
│   ├── calendly/   # 1 files
│   │   └── manifest.yaml
│   ├── canva/   # 1 files
│   │   └── manifest.yaml
│   ├── circleci/   # 1 files
│   │   └── manifest.yaml
│   ├── clickup/   # 1 files
│   │   └── manifest.yaml
│   ├── close/   # 1 files
│   │   └── manifest.yaml
│   ├── cloudflare/   # 1 files
│   │   └── manifest.yaml
│   ├── cloudinary/   # 1 files
│   │   └── manifest.yaml
│   ├── comfy-cloud/   # 1 files
│   │   └── manifest.yaml
│   ├── context7/   # 1 files
│   │   └── manifest.yaml
│   ├── craft/   # 1 files
│   │   └── manifest.yaml
│   ├── datadog/   # 1 files
│   │   └── manifest.yaml
│   ├── deepwiki/   # 1 files
│   │   └── manifest.yaml
│   ├── dropbox/   # 1 files
│   │   └── manifest.yaml
│   ├── figma/   # 1 files
│   │   └── manifest.yaml
│   ├── fireflies/   # 1 files
│   │   └── manifest.yaml
│   ├── gamma/   # 1 files
│   │   └── manifest.yaml
│   ├── gitlab/   # 1 files
│   │   └── manifest.yaml
│   ├── globalping/   # 1 files
│   │   └── manifest.yaml
│   ├── grafana/   # 1 files
│   │   └── manifest.yaml
│   ├── hugging_face/   # 1 files
│   │   └── manifest.yaml
│   ├── indeed/   # 1 files
│   │   └── manifest.yaml
│   ├── intercom/   # 1 files
│   │   └── manifest.yaml
│   ├── kiwi/   # 1 files
│   │   └── manifest.yaml
│   ├── klaviyo/   # 1 files
│   │   └── manifest.yaml
│   ├── linear/   # 1 files
│   │   └── manifest.yaml
│   ├── microsoft-learn/   # 1 files
│   │   └── manifest.yaml
│   ├── miro/   # 1 files
│   │   └── manifest.yaml
│   ├── mixpanel/   # 1 files
│   │   └── manifest.yaml
│   ├── monday/   # 1 files
│   │   └── manifest.yaml
│   ├── motherduck/   # 1 files
│   │   └── manifest.yaml
│   ├── n8n-official/   # 1 files
│   │   └── manifest.yaml
│   ├── neon/   # 1 files
│   │   └── manifest.yaml
│   ├── netlify/   # 1 files
│   │   └── manifest.yaml
│   ├── notion/   # 1 files
│   │   └── manifest.yaml
│   ├── paypal/   # 1 files
│   │   └── manifest.yaml
│   ├── plaid/   # 1 files
│   │   └── manifest.yaml
│   ├── postman/   # 1 files
│   │   └── manifest.yaml
│   ├── prisma-postgres/   # 1 files
│   │   └── manifest.yaml
│   ├── railway/   # 1 files
│   │   └── manifest.yaml
│   ├── robinhood/   # 1 files
│   │   └── manifest.yaml
│   ├── semgrep/   # 1 files
│   │   └── manifest.yaml
│   ├── sentry/   # 1 files
│   │   └── manifest.yaml
│   ├── square/   # 1 files
│   │   └── manifest.yaml
│   ├── strava/   # 1 files
│   │   └── manifest.yaml
│   ├── stripe/   # 1 files
│   │   └── manifest.yaml
│   ├── supabase/   # 1 files
│   │   └── manifest.yaml
│   ├── todoist/   # 1 files
│   │   └── manifest.yaml
│   ├── trivago/   # 1 files
│   │   └── manifest.yaml
│   ├── twelve-data/   # 1 files
│   │   └── manifest.yaml
│   ├── twilio-docs/   # 1 files
│   │   └── manifest.yaml
│   ├── unreal-engine/   # 1 files
│   │   └── manifest.yaml
│   ├── vercel/   # 1 files
│   │   └── manifest.yaml
│   ├── webflow/   # 1 files
│   │   └── manifest.yaml
│   ├── wolfram/   # 1 files
│   │   └── manifest.yaml
│   └── wordpress-com/   # 1 files
│       └── manifest.yaml
├── optional-skills/   # 790 files, 23 dirs
│   ├── autonomous-ai-agents/   # 9 files, 7 dirs
│   │   ├── agent-merge-conflict-arbiter/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── antigravity-cli/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── cli-docs.md
│   │   │   └── SKILL.md
│   │   ├── blackbox/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── dynamic-workflow/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── grok/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── honcho/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── openhands/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── blockchain/   # 6 files, 3 dirs
│   │   ├── evm/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── evm_client.py
│   │   │   └── SKILL.md
│   │   ├── hyperliquid/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── hyperliquid_client.py
│   │   │   └── SKILL.md
│   │   └── solana/   # 2 files, 1 dirs
│   │       ├── scripts/   # 1 files
│   │       │   └── solana_client.py
│   │       └── SKILL.md
│   ├── communication/   # 2 files, 1 dirs
│   │   ├── one-three-one-rule/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── creative/   # 276 files, 30 dirs
│   │   ├── ai-presenter-video/   # 9 files, 3 dirs
│   │   │   ├── assets/   # 1 files
│   │   │   │   └── job.template.json
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── editing.md
│   │   │   │   ├── generation.md
│   │   │   │   └── qa-recovery.md
│   │   │   ├── scripts/   # 3 files
│   │   │   │   ├── finalize_delivery.sh
│   │   │   │   ├── init_job.py
│   │   │   │   └── preflight.py
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   ├── archify/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── ascii-art/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── audiocraft-audio-generation/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── advanced-usage.md
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── auteur/   # 27 files, 3 dirs
│   │   │   ├── references/   # 11 files
│   │   │   │   ├── ambient-backgrounds.md
│   │   │   │   ├── assets.md
│   │   │   │   ├── build.md
│   │   │   │   ├── direct.md
│   │   │   │   ├── motion.md
│   │   │   │   ├── recon.md
│   │   │   │   ├── scroll-cinema.md
│   │   │   │   ├── scroll-flight.md
│   │   │   │   ├── system.md
│   │   │   │   ├── taste.md
│   │   │   │   └── verify.md
│   │   │   ├── scripts/   # 8 files
│   │   │   │   ├── chromadiff.mjs
│   │   │   │   ├── moodboard.mjs
│   │   │   │   ├── motionqa.mjs
│   │   │   │   ├── refscout.mjs
│   │   │   │   ├── shoot.mjs
│   │   │   │   ├── slopscan.mjs
│   │   │   │   ├── source.mjs
│   │   │   │   └── systemscan.mjs
│   │   │   ├── templates/   # 6 files
│   │   │   │   ├── CINEMA-QA.md
│   │   │   │   ├── COMMIT-SHEET.md
│   │   │   │   ├── DESIGN.md
│   │   │   │   ├── STORYBOARD.md
│   │   │   │   ├── SYSTEM-SHEET.md
│   │   │   │   └── scroll-flight-engine.js
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   ├── baoyu-article-illustrator/   # 35 files, 2 dirs
│   │   │   ├── prompts/   # 1 files
│   │   │   │   └── system.md
│   │   │   ├── references/   # 32 files, 2 dirs
│   │   │   │   ├── palettes/   # 4 files
│   │   │   │   │   ├── macaron.md
│   │   │   │   │   ├── mono-ink.md
│   │   │   │   │   ├── neon.md
│   │   │   │   │   └── warm.md
│   │   │   │   ├── styles/   # 23 files
│   │   │   │   │   ├── blueprint.md
│   │   │   │   │   ├── chalkboard.md
│   │   │   │   │   ├── editorial.md
│   │   │   │   │   ├── elegant.md
│   │   │   │   │   ├── fantasy-animation.md
│   │   │   │   │   ├── flat-doodle.md
│   │   │   │   │   ├── flat.md
│   │   │   │   │   ├── ink-notes.md
│   │   │   │   │   ├── intuition-machine.md
│   │   │   │   │   ├── minimal.md
│   │   │   │   │   ├── nature.md
│   │   │   │   │   ├── notion.md
│   │   │   │   │   ├── pixel-art.md
│   │   │   │   │   ├── playful.md
│   │   │   │   │   ├── retro.md
│   │   │   │   │   ├── scientific.md
│   │   │   │   │   ├── screen-print.md
│   │   │   │   │   ├── sketch-notes.md
│   │   │   │   │   ├── sketch.md
│   │   │   │   │   ├── vector-illustration.md
│   │   │   │   │   ├── vintage.md
│   │   │   │   │   ├── warm.md
│   │   │   │   │   └── watercolor.md
│   │   │   │   ├── prompt-construction.md
│   │   │   │   ├── style-presets.md
│   │   │   │   ├── styles.md
│   │   │   │   ├── usage.md
│   │   │   │   └── workflow.md
│   │   │   ├── PORT_NOTES.md
│   │   │   └── SKILL.md
│   │   ├── baoyu-comic/   # 35 files, 1 dirs
│   │   │   ├── references/   # 33 files, 4 dirs
│   │   │   │   ├── art-styles/   # 6 files
│   │   │   │   │   ├── chalk.md
│   │   │   │   │   ├── ink-brush.md
│   │   │   │   │   ├── ligne-claire.md
│   │   │   │   │   ├── manga.md
│   │   │   │   │   ├── minimalist.md
│   │   │   │   │   └── realistic.md
│   │   │   │   ├── layouts/   # 7 files
│   │   │   │   │   ├── cinematic.md
│   │   │   │   │   ├── dense.md
│   │   │   │   │   ├── four-panel.md
│   │   │   │   │   ├── mixed.md
│   │   │   │   │   ├── splash.md
│   │   │   │   │   ├── standard.md
│   │   │   │   │   └── webtoon.md
│   │   │   │   ├── presets/   # 5 files
│   │   │   │   │   ├── concept-story.md
│   │   │   │   │   ├── four-panel.md
│   │   │   │   │   ├── ohmsha.md
│   │   │   │   │   ├── shoujo.md
│   │   │   │   │   └── wuxia.md
│   │   │   │   ├── tones/   # 7 files
│   │   │   │   │   ├── action.md
│   │   │   │   │   ├── dramatic.md
│   │   │   │   │   ├── energetic.md
│   │   │   │   │   ├── neutral.md
│   │   │   │   │   ├── romantic.md
│   │   │   │   │   ├── vintage.md
│   │   │   │   │   └── warm.md
│   │   │   │   ├── analysis-framework.md
│   │   │   │   ├── auto-selection.md
│   │   │   │   ├── base-prompt.md
│   │   │   │   ├── character-template.md
│   │   │   │   ├── ohmsha-guide.md
│   │   │   │   ├── partial-workflows.md
│   │   │   │   ├── storyboard-template.md
│   │   │   │   └── workflow.md
│   │   │   ├── PORT_NOTES.md
│   │   │   └── SKILL.md
│   │   ├── brag/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── brag-slim/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── comfyui/   # 33 files, 4 dirs
│   │   │   ├── references/   # 4 files
│   │   │   │   ├── official-cli.md
│   │   │   │   ├── rest-api.md
│   │   │   │   ├── template-integrity.md
│   │   │   │   └── workflow-format.md
│   │   │   ├── scripts/   # 11 files
│   │   │   │   ├── _common.py
│   │   │   │   ├── auto_fix_deps.py
│   │   │   │   ├── check_deps.py
│   │   │   │   ├── comfyui_setup.sh
│   │   │   │   ├── extract_schema.py
│   │   │   │   ├── fetch_logs.py
│   │   │   │   ├── hardware_check.py
│   │   │   │   ├── health_check.py
│   │   │   │   ├── run_batch.py
│   │   │   │   ├── run_workflow.py
│   │   │   │   └── ws_monitor.py
│   │   │   ├── tests/   # 8 files
│   │   │   │   ├── README.md
│   │   │   │   ├── conftest.py
│   │   │   │   ├── pytest.ini
│   │   │   │   ├── test_check_deps.py
│   │   │   │   ├── test_cloud_integration.py
│   │   │   │   ├── test_common.py
│   │   │   │   ├── test_extract_schema.py
│   │   │   │   └── test_run_workflow.py
│   │   │   ├── workflows/   # 9 files
│   │   │   │   ├── README.md
│   │   │   │   ├── animatediff_video.json
│   │   │   │   ├── flux_dev_txt2img.json
│   │   │   │   ├── sd15_txt2img.json
│   │   │   │   ├── sdxl_img2img.json
│   │   │   │   ├── sdxl_inpaint.json
│   │   │   │   ├── sdxl_txt2img.json
│   │   │   │   ├── upscale_4x.json
│   │   │   │   └── wan_video_t2v.json
│   │   │   └── SKILL.md
│   │   ├── concept-diagrams/   # 20 files, 3 dirs
│   │   │   ├── examples/   # 15 files
│   │   │   │   ├── apartment-floor-plan-conversion.md
│   │   │   │   ├── automated-password-reset-flow.md
│   │   │   │   ├── autonomous-llm-research-agent-flow.md
│   │   │   │   ├── banana-journey-tree-to-smoothie.md
│   │   │   │   ├── commercial-aircraft-structure.md
│   │   │   │   ├── cpu-ooo-microarchitecture.md
│   │   │   │   ├── electricity-grid-flow.md
│   │   │   │   ├── feature-film-production-pipeline.md
│   │   │   │   ├── hospital-emergency-department-flow.md
│   │   │   │   ├── ml-benchmark-grouped-bar-chart.md
│   │   │   │   ├── place-order-uml-sequence.md
│   │   │   │   ├── smart-city-infrastructure.md
│   │   │   │   ├── smartphone-layer-anatomy.md
│   │   │   │   ├── sn2-reaction-mechanism.md
│   │   │   │   └── wind-turbine-structure.md
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── dashboard-patterns.md
│   │   │   │   ├── infrastructure-patterns.md
│   │   │   │   └── physical-shape-cookbook.md
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── template.html
│   │   │   └── SKILL.md
│   │   ├── creative-ideation/   # 28 files, 1 dirs
│   │   │   ├── references/   # 27 files, 1 dirs
│   │   │   │   ├── methods/   # 22 files
│   │   │   │   │   ├── affinity-diagrams.md
│   │   │   │   │   ├── analogy-and-blending.md
│   │   │   │   │   ├── biomimicry.md
│   │   │   │   │   ├── chance-and-remix.md
│   │   │   │   │   ├── compression-progress.md
│   │   │   │   │   ├── creative-discipline.md
│   │   │   │   │   ├── defamiliarization.md
│   │   │   │   │   ├── derive-and-mapping.md
│   │   │   │   │   ├── first-principles.md
│   │   │   │   │   ├── jobs-to-be-done.md
│   │   │   │   │   ├── lateral-provocations.md
│   │   │   │   │   ├── leverage-points.md
│   │   │   │   │   ├── oblique-strategies.md
│   │   │   │   │   ├── oulipo.md
│   │   │   │   │   ├── pataphysics.md
│   │   │   │   │   ├── pattern-languages.md
│   │   │   │   │   ├── polya.md
│   │   │   │   │   ├── premortem-and-inversion.md
│   │   │   │   │   ├── scamper.md
│   │   │   │   │   ├── story-skeletons.md
│   │   │   │   │   ├── triz-principles.md
│   │   │   │   │   └── volume-generation.md
│   │   │   │   ├── anti-slop.md
│   │   │   │   ├── exercises.md
│   │   │   │   ├── full-prompt-library.md
│   │   │   │   ├── heuristics.md
│   │   │   │   └── method-catalog.md
│   │   │   └── SKILL.md
│   │   ├── draw-your-font/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── dream-loop/   # 2 files
│   │   │   ├── LICENSE.txt
│   │   │   └── SKILL.md
│   │   ├── excalidraw/   # 5 files, 2 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── colors.md
│   │   │   │   ├── dark-mode.md
│   │   │   │   └── examples.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── upload.py
│   │   │   └── SKILL.md
│   │   ├── heartmula/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── hyperframes/   # 8 files, 2 dirs
│   │   │   ├── references/   # 6 files
│   │   │   │   ├── cli.md
│   │   │   │   ├── composition.md
│   │   │   │   ├── features.md
│   │   │   │   ├── gsap.md
│   │   │   │   ├── troubleshooting.md
│   │   │   │   └── website-to-video.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── setup.sh
│   │   │   └── SKILL.md
│   │   ├── impeccable/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── ip-as-logo/   # 2 files
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   ├── kanban-video-orchestrator/   # 12 files, 3 dirs
│   │   │   ├── assets/   # 3 files
│   │   │   │   ├── brief.md.tmpl
│   │   │   │   ├── setup.sh.tmpl
│   │   │   │   └── soul.md.tmpl
│   │   │   ├── references/   # 6 files
│   │   │   │   ├── examples.md
│   │   │   │   ├── intake.md
│   │   │   │   ├── kanban-setup.md
│   │   │   │   ├── monitoring.md
│   │   │   │   ├── role-archetypes.md
│   │   │   │   └── tool-matrix.md
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── bootstrap_pipeline.py
│   │   │   │   └── monitor.py
│   │   │   └── SKILL.md
│   │   ├── meme-generation/   # 5 files, 1 dirs
│   │   │   ├── scripts/   # 3 files
│   │   │   │   ├── .gitignore
│   │   │   │   ├── generate_meme.py
│   │   │   │   └── templates.json
│   │   │   ├── EXAMPLES.md
│   │   │   └── SKILL.md
│   │   ├── mono-color/   # 11 files, 2 dirs
│   │   │   ├── design-system/   # 6 files
│   │   │   │   ├── carriers.json
│   │   │   │   ├── colors.json
│   │   │   │   ├── compositions.json
│   │   │   │   ├── imperfections.json
│   │   │   │   ├── rhythm.json
│   │   │   │   └── typography.json
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── composition.md
│   │   │   │   ├── quality-gate.md
│   │   │   │   └── visual-language.md
│   │   │   ├── LICENSE.txt
│   │   │   └── SKILL.md
│   │   ├── pixel-art/   # 7 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── palettes.md
│   │   │   ├── scripts/   # 4 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── palettes.py
│   │   │   │   ├── pixel_art.py
│   │   │   │   └── pixel_art_video.py
│   │   │   ├── ATTRIBUTION.md
│   │   │   └── SKILL.md
│   │   ├── pretext/   # 4 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── patterns.md
│   │   │   ├── templates/   # 2 files
│   │   │   │   ├── donut-orbit.html
│   │   │   │   └── hello-orb-flow.html
│   │   │   └── SKILL.md
│   │   ├── simple-english/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── checklist.md
│   │   │   │   └── use-cases.md
│   │   │   └── SKILL.md
│   │   ├── sketch/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── social-media-content-calendar/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── system-atlas/   # 7 files, 2 dirs
│   │   │   ├── assets/   # 3 files
│   │   │   │   ├── build.mjs
│   │   │   │   ├── data.example.mjs
│   │   │   │   └── template.html
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── design-language.md
│   │   │   │   └── process-and-lessons.md
│   │   │   ├── LICENSE.txt
│   │   │   └── SKILL.md
│   │   ├── tldraw-offline/   # 4 files, 1 dirs
│   │   │   ├── scripts/   # 3 files
│   │   │   │   ├── counter.js
│   │   │   │   ├── main.js
│   │   │   │   └── validate_shapes.mjs
│   │   │   └── SKILL.md
│   │   └── unreal-mcp/   # 6 files, 1 dirs
│   │       ├── references/   # 5 files
│   │       │   ├── advanced-workflows.md
│   │       │   ├── pitfalls.md
│   │       │   ├── recipes.md
│   │       │   ├── scene-craft.md
│   │       │   └── tool-surface.md
│   │       └── SKILL.md
│   ├── data-science/   # 2 files, 1 dirs
│   │   ├── jupyter-notebook/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── devops/   # 17 files, 7 dirs
│   │   ├── actual-setup/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── opencode.md
│   │   │   └── SKILL.md
│   │   ├── docker-management/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── hermes-s6-container-supervision/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── inference-sh-cli/   # 5 files, 1 dirs
│   │   │   ├── references/   # 4 files
│   │   │   │   ├── app-discovery.md
│   │   │   │   ├── authentication.md
│   │   │   │   ├── cli-reference.md
│   │   │   │   └── running-apps.md
│   │   │   └── SKILL.md
│   │   ├── pinggy-tunnel/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── setup-wizard-generator/   # 2 files, 1 dirs
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── template.sh
│   │   │   └── SKILL.md
│   │   └── watchers/   # 5 files, 1 dirs
│   │       ├── scripts/   # 4 files
│   │       │   ├── _watermark.py
│   │       │   ├── watch_github.py
│   │       │   ├── watch_http_json.py
│   │       │   └── watch_rss.py
│   │       └── SKILL.md
│   ├── dogfood/   # 2 files, 1 dirs
│   │   ├── adversarial-ux-test/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── email/   # 6 files, 1 dirs
│   │   └── agentmail/   # 6 files, 1 dirs
│   │       ├── references/   # 5 files
│   │       │   ├── core.md
│   │       │   ├── mcp.md
│   │       │   ├── signup.md
│   │       │   ├── webhooks.md
│   │       │   └── websockets.md
│   │       └── SKILL.md
│   ├── finance/   # 19 files, 9 dirs
│   │   ├── 3-statement-model/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── formatting.md
│   │   │   │   ├── formulas.md
│   │   │   │   └── sec-filings.md
│   │   │   └── SKILL.md
│   │   ├── comps-analysis/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── dcf-model/   # 4 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── validate_dcf.py
│   │   │   ├── SKILL.md
│   │   │   ├── TROUBLESHOOTING.md
│   │   │   └── requirements.txt
│   │   ├── excel-author/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── recalc.py
│   │   │   └── SKILL.md
│   │   ├── lbo-model/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── merger-model/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── polymarket/   # 3 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── api-endpoints.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── polymarket.py
│   │   │   └── SKILL.md
│   │   ├── pptx-author/   # 1 files
│   │   │   └── SKILL.md
│   │   └── stocks/   # 2 files, 1 dirs
│   │       ├── scripts/   # 1 files
│   │       │   └── stocks_client.py
│   │       └── SKILL.md
│   ├── gaming/   # 3 files, 2 dirs
│   │   ├── minecraft-modpack-server/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── pokemon-player/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── health/   # 9 files, 2 dirs
│   │   ├── fitness-nutrition/   # 4 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── FORMULAS.md
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── body_calc.py
│   │   │   │   └── nutrition_search.py
│   │   │   └── SKILL.md
│   │   ├── neuroskill-bci/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── api.md
│   │   │   │   ├── metrics.md
│   │   │   │   └── protocols.md
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── mcp/   # 11 files, 3 dirs
│   │   ├── fastmcp/   # 6 files, 3 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── fastmcp-cli.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── scaffold_fastmcp.py
│   │   │   ├── templates/   # 3 files
│   │   │   │   ├── api_wrapper.py
│   │   │   │   ├── database_server.py
│   │   │   │   └── file_processor.py
│   │   │   └── SKILL.md
│   │   ├── mcp-oauth-remote-gateway/   # 3 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── stripe-mcp-oauth-revocation.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── diagnose-oauth-mcp.py
│   │   │   └── SKILL.md
│   │   ├── mcporter/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── migration/   # 3 files, 1 dirs
│   │   ├── openclaw-migration/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── openclaw_to_hermes.py
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── mlops/   # 138 files, 30 dirs
│   │   ├── accelerate/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── custom-plugins.md
│   │   │   │   ├── megatron-integration.md
│   │   │   │   └── performance.md
│   │   │   └── SKILL.md
│   │   ├── chroma/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── integration.md
│   │   │   └── SKILL.md
│   │   ├── clip/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── applications.md
│   │   │   └── SKILL.md
│   │   ├── evaluation/   # 10 files, 2 dirs
│   │   │   ├── evaluating-llms-harness/   # 5 files, 1 dirs
│   │   │   │   ├── references/   # 4 files
│   │   │   │   │   ├── api-evaluation.md
│   │   │   │   │   ├── benchmark-guide.md
│   │   │   │   │   ├── custom-tasks.md
│   │   │   │   │   └── distributed-eval.md
│   │   │   │   └── SKILL.md
│   │   │   ├── weights-and-biases/   # 4 files, 1 dirs
│   │   │   │   ├── references/   # 3 files
│   │   │   │   │   ├── artifacts.md
│   │   │   │   │   ├── integrations.md
│   │   │   │   │   └── sweeps.md
│   │   │   │   └── SKILL.md
│   │   │   └── DESCRIPTION.md
│   │   ├── faiss/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── index_types.md
│   │   │   └── SKILL.md
│   │   ├── flash-attention/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── benchmarks.md
│   │   │   │   └── transformers-integration.md
│   │   │   └── SKILL.md
│   │   ├── guidance/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── backends.md
│   │   │   │   ├── constraints.md
│   │   │   │   └── examples.md
│   │   │   └── SKILL.md
│   │   ├── huggingface-tokenizers/   # 5 files, 1 dirs
│   │   │   ├── references/   # 4 files
│   │   │   │   ├── algorithms.md
│   │   │   │   ├── integration.md
│   │   │   │   ├── pipeline.md
│   │   │   │   └── training.md
│   │   │   └── SKILL.md
│   │   ├── inference/   # 17 files, 3 dirs
│   │   │   ├── llama-cpp/   # 7 files, 1 dirs
│   │   │   │   ├── references/   # 6 files
│   │   │   │   │   ├── advanced-usage.md
│   │   │   │   │   ├── hub-discovery.md
│   │   │   │   │   ├── optimization.md
│   │   │   │   │   ├── quantization.md
│   │   │   │   │   ├── server.md
│   │   │   │   │   └── troubleshooting.md
│   │   │   │   └── SKILL.md
│   │   │   ├── outlines/   # 4 files, 1 dirs
│   │   │   │   ├── references/   # 3 files
│   │   │   │   │   ├── backends.md
│   │   │   │   │   ├── examples.md
│   │   │   │   │   └── json_generation.md
│   │   │   │   └── SKILL.md
│   │   │   ├── serving-llms-vllm/   # 5 files, 1 dirs
│   │   │   │   ├── references/   # 4 files
│   │   │   │   │   ├── optimization.md
│   │   │   │   │   ├── quantization.md
│   │   │   │   │   ├── server-deployment.md
│   │   │   │   │   └── troubleshooting.md
│   │   │   │   └── SKILL.md
│   │   │   └── DESCRIPTION.md
│   │   ├── instructor/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── examples.md
│   │   │   │   ├── providers.md
│   │   │   │   └── validation.md
│   │   │   └── SKILL.md
│   │   ├── lambda-labs/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── advanced-usage.md
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── llava/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── training.md
│   │   │   └── SKILL.md
│   │   ├── modal/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── advanced-usage.md
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── models/   # 5 files, 2 dirs
│   │   │   ├── huggingface-hub/   # 1 files
│   │   │   │   └── SKILL.md
│   │   │   ├── segment-anything-model/   # 3 files, 1 dirs
│   │   │   │   ├── references/   # 2 files
│   │   │   │   │   ├── advanced-usage.md
│   │   │   │   │   └── troubleshooting.md
│   │   │   │   └── SKILL.md
│   │   │   └── DESCRIPTION.md
│   │   ├── nemo-curator/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── deduplication.md
│   │   │   │   └── filtering.md
│   │   │   └── SKILL.md
│   │   ├── obliteratus/   # 6 files, 2 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── analysis-modules.md
│   │   │   │   └── methods-guide.md
│   │   │   ├── templates/   # 3 files
│   │   │   │   ├── abliteration-config.yaml
│   │   │   │   ├── analysis-study.yaml
│   │   │   │   └── batch-abliteration.yaml
│   │   │   └── SKILL.md
│   │   ├── peft/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── advanced-usage.md
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── pinecone/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── deployment.md
│   │   │   └── SKILL.md
│   │   ├── pytorch-fsdp/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── common-patterns.md
│   │   │   │   ├── index.md
│   │   │   │   └── other.md
│   │   │   └── SKILL.md
│   │   ├── pytorch-lightning/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── callbacks.md
│   │   │   │   ├── distributed.md
│   │   │   │   └── hyperparameter-tuning.md
│   │   │   └── SKILL.md
│   │   ├── qdrant/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── advanced-usage.md
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── research/   # 5 files, 1 dirs
│   │   │   ├── dspy/   # 4 files, 1 dirs
│   │   │   │   ├── references/   # 3 files
│   │   │   │   │   ├── examples.md
│   │   │   │   │   ├── modules.md
│   │   │   │   │   └── optimizers.md
│   │   │   │   └── SKILL.md
│   │   │   └── DESCRIPTION.md
│   │   ├── saelens/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── README.md
│   │   │   │   ├── api.md
│   │   │   │   └── tutorials.md
│   │   │   └── SKILL.md
│   │   ├── simpo/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── datasets.md
│   │   │   │   ├── hyperparameters.md
│   │   │   │   └── loss-functions.md
│   │   │   └── SKILL.md
│   │   ├── slime/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── api-reference.md
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── stable-diffusion/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── advanced-usage.md
│   │   │   │   └── troubleshooting.md
│   │   │   └── SKILL.md
│   │   ├── tensorrt-llm/   # 4 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── multi-gpu.md
│   │   │   │   ├── optimization.md
│   │   │   │   └── serving.md
│   │   │   └── SKILL.md
│   │   ├── torchtitan/   # 5 files, 1 dirs
│   │   │   ├── references/   # 4 files
│   │   │   │   ├── checkpoint.md
│   │   │   │   ├── custom-models.md
│   │   │   │   ├── float8.md
│   │   │   │   └── fsdp.md
│   │   │   └── SKILL.md
│   │   ├── training/   # 17 files, 3 dirs
│   │   │   ├── axolotl/   # 5 files, 1 dirs
│   │   │   │   ├── references/   # 4 files
│   │   │   │   │   ├── api.md
│   │   │   │   │   ├── dataset-formats.md
│   │   │   │   │   ├── index.md
│   │   │   │   │   └── other.md
│   │   │   │   └── SKILL.md
│   │   │   ├── trl-fine-tuning/   # 7 files, 2 dirs
│   │   │   │   ├── references/   # 5 files
│   │   │   │   │   ├── dpo-variants.md
│   │   │   │   │   ├── grpo-training.md
│   │   │   │   │   ├── online-rl.md
│   │   │   │   │   ├── reward-modeling.md
│   │   │   │   │   └── sft-training.md
│   │   │   │   ├── templates/   # 1 files
│   │   │   │   │   └── basic_grpo_training.py
│   │   │   │   └── SKILL.md
│   │   │   └── unsloth/   # 5 files, 1 dirs
│   │   │       ├── references/   # 4 files
│   │   │       │   ├── index.md
│   │   │       │   ├── llms-full.md
│   │   │       │   ├── llms-txt.md
│   │   │       │   └── llms.md
│   │   │       └── SKILL.md
│   │   └── whisper/   # 2 files, 1 dirs
│   │       ├── references/   # 1 files
│   │       │   └── languages.md
│   │       └── SKILL.md
│   ├── payments/   # 3 files, 3 dirs
│   │   ├── mpp-agent/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── stripe-link-cli/   # 1 files
│   │   │   └── SKILL.md
│   │   └── stripe-projects/   # 1 files
│   │       └── SKILL.md
│   ├── productivity/   # 20 files, 10 dirs
│   │   ├── canvas/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── canvas_api.py
│   │   │   └── SKILL.md
│   │   ├── decision-questionnaire/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── here-now/   # 3 files, 1 dirs
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── drive.sh
│   │   │   │   └── publish.sh
│   │   │   └── SKILL.md
│   │   ├── live-dashboard/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── memento-flashcards/   # 3 files, 1 dirs
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── memento_cards.py
│   │   │   │   └── youtube_quiz.py
│   │   │   └── SKILL.md
│   │   ├── property-listings/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── shop/   # 5 files, 1 dirs
│   │   │   ├── references/   # 4 files
│   │   │   │   ├── catalog-mcp.md
│   │   │   │   ├── direct-api.md
│   │   │   │   ├── legal.md
│   │   │   │   └── safety.md
│   │   │   └── SKILL.md
│   │   ├── shopify/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── siyuan/   # 1 files
│   │   │   └── SKILL.md
│   │   └── telephony/   # 2 files, 1 dirs
│   │       ├── scripts/   # 1 files
│   │       │   └── telephony.py
│   │       └── SKILL.md
│   ├── research/   # 111 files, 15 dirs
│   │   ├── bioinformatics/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── blogwatcher/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── darwinian-evolver/   # 4 files, 2 dirs
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── parrot_openrouter.py
│   │   │   │   └── show_snapshot.py
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── custom_problem_template.py
│   │   │   └── SKILL.md
│   │   ├── domain-intel/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── domain_intel.py
│   │   │   └── SKILL.md
│   │   ├── drug-discovery/   # 4 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── ADMET_REFERENCE.md
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── chembl_target.py
│   │   │   │   └── ro5_screen.py
│   │   │   └── SKILL.md
│   │   ├── duckduckgo-search/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── duckduckgo.sh
│   │   │   └── SKILL.md
│   │   ├── gitnexus-explorer/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── proxy.mjs
│   │   │   └── SKILL.md
│   │   ├── osint-investigation/   # 29 files, 3 dirs
│   │   │   ├── references/   # 11 files, 1 dirs
│   │   │   │   └── sources/   # 11 files
│   │   │   │       ├── courtlistener.md
│   │   │   │       ├── gdelt.md
│   │   │   │       ├── icij-offshore.md
│   │   │   │       ├── nyc-acris.md
│   │   │   │       ├── ofac-sdn.md
│   │   │   │       ├── opencorporates.md
│   │   │   │       ├── sec-edgar.md
│   │   │   │       ├── senate-ld.md
│   │   │   │       ├── usaspending.md
│   │   │   │       ├── wayback.md
│   │   │   │       └── wikipedia.md
│   │   │   ├── scripts/   # 16 files
│   │   │   │   ├── _http.py
│   │   │   │   ├── _normalize.py
│   │   │   │   ├── build_findings.py
│   │   │   │   ├── entity_resolution.py
│   │   │   │   ├── fetch_courtlistener.py
│   │   │   │   ├── fetch_gdelt.py
│   │   │   │   ├── fetch_icij_offshore.py
│   │   │   │   ├── fetch_nyc_acris.py
│   │   │   │   ├── fetch_ofac_sdn.py
│   │   │   │   ├── fetch_opencorporates.py
│   │   │   │   ├── fetch_sec_edgar.py
│   │   │   │   ├── fetch_senate_ld.py
│   │   │   │   ├── fetch_usaspending.py
│   │   │   │   ├── fetch_wayback.py
│   │   │   │   ├── fetch_wikipedia.py
│   │   │   │   └── timing_analysis.py
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── source-template.md
│   │   │   └── SKILL.md
│   │   ├── parallel-cli/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── pinecone-research/   # 3 files, 1 dirs
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── memory_manager.py
│   │   │   │   └── rag_pipeline.py
│   │   │   └── SKILL.md
│   │   ├── qmd/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── research-paper-writing/   # 56 files, 2 dirs
│   │   │   ├── references/   # 10 files
│   │   │   │   ├── autoreason-methodology.md
│   │   │   │   ├── checklists.md
│   │   │   │   ├── citation-workflow.md
│   │   │   │   ├── experiment-patterns.md
│   │   │   │   ├── human-evaluation.md
│   │   │   │   ├── paper-types.md
│   │   │   │   ├── phase5-paper-drafting.md
│   │   │   │   ├── reviewer-guidelines.md
│   │   │   │   ├── sources.md
│   │   │   │   └── writing-guide.md
│   │   │   ├── templates/   # 45 files, 6 dirs
│   │   │   │   ├── aaai2026/   # 6 files
│   │   │   │   │   ├── README.md
│   │   │   │   │   ├── aaai2026-unified-supp.tex
│   │   │   │   │   ├── aaai2026-unified-template.tex
│   │   │   │   │   ├── aaai2026.bib
│   │   │   │   │   ├── aaai2026.bst
│   │   │   │   │   └── aaai2026.sty
│   │   │   │   ├── acl/   # 8 files
│   │   │   │   │   ├── README.md
│   │   │   │   │   ├── acl.sty
│   │   │   │   │   ├── acl_latex.tex
│   │   │   │   │   ├── acl_lualatex.tex
│   │   │   │   │   ├── acl_natbib.bst
│   │   │   │   │   ├── anthology.bib.txt
│   │   │   │   │   ├── custom.bib
│   │   │   │   │   └── formatting.md
│   │   │   │   ├── colm2025/   # 9 files
│   │   │   │   │   ├── README.md
│   │   │   │   │   ├── colm2025_conference.bib
│   │   │   │   │   ├── colm2025_conference.bst
│   │   │   │   │   ├── colm2025_conference.pdf
│   │   │   │   │   ├── colm2025_conference.sty
│   │   │   │   │   ├── colm2025_conference.tex
│   │   │   │   │   ├── fancyhdr.sty
│   │   │   │   │   ├── math_commands.tex
│   │   │   │   │   └── natbib.sty
│   │   │   │   ├── iclr2026/   # 8 files
│   │   │   │   │   ├── fancyhdr.sty
│   │   │   │   │   ├── iclr2026_conference.bib
│   │   │   │   │   ├── iclr2026_conference.bst
│   │   │   │   │   ├── iclr2026_conference.pdf
│   │   │   │   │   ├── iclr2026_conference.sty
│   │   │   │   │   ├── iclr2026_conference.tex
│   │   │   │   │   ├── math_commands.tex
│   │   │   │   │   └── natbib.sty
│   │   │   │   ├── icml2026/   # 9 files
│   │   │   │   │   ├── algorithm.sty
│   │   │   │   │   ├── algorithmic.sty
│   │   │   │   │   ├── example_paper.bib
│   │   │   │   │   ├── example_paper.pdf
│   │   │   │   │   ├── example_paper.tex
│   │   │   │   │   ├── fancyhdr.sty
│   │   │   │   │   ├── icml2026.bst
│   │   │   │   │   ├── icml2026.sty
│   │   │   │   │   └── icml_numpapers.pdf
│   │   │   │   ├── neurips2025/   # 4 files
│   │   │   │   │   ├── Makefile
│   │   │   │   │   ├── extra_pkgs.tex
│   │   │   │   │   ├── main.tex
│   │   │   │   │   └── neurips.sty
│   │   │   │   └── README.md
│   │   │   └── SKILL.md
│   │   ├── rss-feeds/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── feed.py
│   │   │   └── SKILL.md
│   │   ├── scrapling/   # 1 files
│   │   │   └── SKILL.md
│   │   └── searxng-search/   # 2 files, 1 dirs
│   │       ├── scripts/   # 1 files
│   │       │   └── searxng.sh
│   │       └── SKILL.md
│   ├── security/   # 87 files, 6 dirs
│   │   ├── 1password/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── cli-examples.md
│   │   │   │   └── get-started.md
│   │   │   └── SKILL.md
│   │   ├── godmode/   # 9 files, 3 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── jailbreak-templates.md
│   │   │   │   └── refusal-detection.md
│   │   │   ├── scripts/   # 4 files
│   │   │   │   ├── auto_jailbreak.py
│   │   │   │   ├── godmode_race.py
│   │   │   │   ├── load_godmode.py
│   │   │   │   └── parseltongue.py
│   │   │   ├── templates/   # 2 files
│   │   │   │   ├── prefill-subtle.json
│   │   │   │   └── prefill.json
│   │   │   └── SKILL.md
│   │   ├── oss-forensics/   # 8 files, 3 dirs
│   │   │   ├── references/   # 4 files
│   │   │   │   ├── evidence-types.md
│   │   │   │   ├── github-archive-guide.md
│   │   │   │   ├── investigation-templates.md
│   │   │   │   └── recovery-techniques.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── evidence-store.py
│   │   │   ├── templates/   # 2 files
│   │   │   │   ├── forensic-report.md
│   │   │   │   └── malicious-package-report.md
│   │   │   └── SKILL.md
│   │   ├── sherlock/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── unbroker/   # 56 files, 4 dirs
│   │   │   ├── assets/   # 1 files
│   │   │   │   └── unbroker.png
│   │   │   ├── references/   # 28 files, 2 dirs
│   │   │   │   ├── brokers/   # 22 files
│   │   │   │   │   ├── addresses.json
│   │   │   │   │   ├── advancedbackgroundchecks.json
│   │   │   │   │   ├── beenverified.json
│   │   │   │   │   ├── clustal.json
│   │   │   │   │   ├── clustrmaps.json
│   │   │   │   │   ├── cyberbackgroundchecks.json
│   │   │   │   │   ├── familytreenow.json
│   │   │   │   │   ├── fastpeoplesearch.json
│   │   │   │   │   ├── intelius.json
│   │   │   │   │   ├── mylife.json
│   │   │   │   │   ├── nuwber.json
│   │   │   │   │   ├── peekyou.json
│   │   │   │   │   ├── peoplefinders.json
│   │   │   │   │   ├── radaris.json
│   │   │   │   │   ├── rehold.json
│   │   │   │   │   ├── searchpeoplefree.json
│   │   │   │   │   ├── socialcatfish.json
│   │   │   │   │   ├── spokeo.json
│   │   │   │   │   ├── thatsthem.json
│   │   │   │   │   ├── truepeoplesearch.json
│   │   │   │   │   ├── usphonebook.json
│   │   │   │   │   └── whitepages.json
│   │   │   │   ├── legal/   # 3 files
│   │   │   │   │   ├── ccpa.md
│   │   │   │   │   ├── drop.md
│   │   │   │   │   └── gdpr.md
│   │   │   │   ├── methods.md
│   │   │   │   ├── site-playbooks.md
│   │   │   │   └── state-machine.md
│   │   │   ├── scripts/   # 19 files
│   │   │   │   ├── autopilot.py
│   │   │   │   ├── badbool.py
│   │   │   │   ├── brokers.py
│   │   │   │   ├── cdp.py
│   │   │   │   ├── config.py
│   │   │   │   ├── crypto.py
│   │   │   │   ├── dossier.py
│   │   │   │   ├── email_modes.py
│   │   │   │   ├── emailer.py
│   │   │   │   ├── ledger.py
│   │   │   │   ├── legal.py
│   │   │   │   ├── paths.py
│   │   │   │   ├── pdd.py
│   │   │   │   ├── registry.py
│   │   │   │   ├── report.py
│   │   │   │   ├── scan.py
│   │   │   │   ├── storage.py
│   │   │   │   ├── tiers.py
│   │   │   │   └── vectors.py
│   │   │   ├── templates/   # 6 files, 2 dirs
│   │   │   │   ├── consent/   # 1 files
│   │   │   │   │   └── authorization.md
│   │   │   │   └── emails/   # 5 files
│   │   │   │       ├── ccpa-authorized-agent.txt
│   │   │   │       ├── ccpa-deletion.txt
│   │   │   │       ├── ccpa-indirect-deletion.txt
│   │   │   │       ├── gdpr-erasure.txt
│   │   │   │       └── generic-optout.txt
│   │   │   ├── README.md
│   │   │   └── SKILL.md
│   │   ├── web-pentest/   # 9 files, 3 dirs
│   │   │   ├── references/   # 4 files
│   │   │   │   ├── bypass-techniques.md
│   │   │   │   ├── exploitation-techniques.md
│   │   │   │   ├── scope-enforcement.md
│   │   │   │   └── vuln-taxonomy.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── recon-scan.sh
│   │   │   ├── templates/   # 3 files
│   │   │   │   ├── authorization.md
│   │   │   │   ├── exploitation-queue.json
│   │   │   │   └── pentest-report.md
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── smart-home/   # 2 files, 1 dirs
│   │   ├── openhue/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── social-media/   # 2 files, 1 dirs
│   │   └── reddit-reading/   # 2 files, 1 dirs
│   │       ├── scripts/   # 1 files
│   │       │   └── reddit.py
│   │       └── SKILL.md
│   ├── software-development/   # 29 files, 6 dirs
│   │   ├── ast-grep/   # 14 files, 3 dirs
│   │   │   ├── references/   # 7 files
│   │   │   │   ├── cli.md
│   │   │   │   ├── install.md
│   │   │   │   ├── patterns.md
│   │   │   │   ├── pitfalls.md
│   │   │   │   ├── recipes.md
│   │   │   │   ├── sgconfig.md
│   │   │   │   └── yaml-rules.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── ast_grep_helper.py
│   │   │   ├── tests/   # 2 files
│   │   │   │   ├── smoke.ps1
│   │   │   │   └── smoke.sh
│   │   │   ├── LICENSE
│   │   │   ├── SKILL.md
│   │   │   ├── install.ps1
│   │   │   └── install.sh
│   │   ├── code-wiki/   # 5 files, 1 dirs
│   │   │   ├── templates/   # 4 files
│   │   │   │   ├── README.md
│   │   │   │   ├── architecture.md
│   │   │   │   ├── getting-started.md
│   │   │   │   └── module.md
│   │   │   └── SKILL.md
│   │   ├── grill-me/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── pr-lens/   # 5 files, 1 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── config.md
│   │   │   │   ├── example.graph.json
│   │   │   │   └── graph-document.md
│   │   │   ├── LICENSE.txt
│   │   │   └── SKILL.md
│   │   ├── rest-graphql-debug/   # 1 files
│   │   │   └── SKILL.md
│   │   └── subagent-driven-development/   # 3 files, 1 dirs
│   │       ├── references/   # 2 files
│   │       │   ├── context-budget-discipline.md
│   │       │   └── gates-taxonomy.md
│   │       └── SKILL.md
│   ├── web-development/   # 31 files, 5 dirs
│   │   ├── cloudflare-temporary-deploy/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── parse_deploy_output.py
│   │   │   └── SKILL.md
│   │   ├── har-derived-api-client/   # 4 files, 1 dirs
│   │   │   ├── scripts/   # 3 files
│   │   │   │   ├── har_capture.py
│   │   │   │   ├── har_capture_cdp.py
│   │   │   │   └── har_to_client.py
│   │   │   └── SKILL.md
│   │   ├── page-agent/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── publish-site/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── scrollcraft/   # 22 files, 4 dirs
│   │   │   ├── engine/   # 2 files
│   │   │   │   ├── scrollcraft.css
│   │   │   │   └── scrollcraft.js
│   │   │   ├── references/   # 10 files
│   │   │   │   ├── assets.md
│   │   │   │   ├── device-diag.html
│   │   │   │   ├── devices.md
│   │   │   │   ├── feel.md
│   │   │   │   ├── taste.md
│   │   │   │   ├── template.html
│   │   │   │   ├── uniqueness.md
│   │   │   │   ├── verify.md
│   │   │   │   ├── worldflight.md
│   │   │   │   └── worlds.md
│   │   │   ├── scripts/   # 7 files
│   │   │   │   ├── doctor.mjs
│   │   │   │   ├── encode.sh
│   │   │   │   ├── kie.mjs
│   │   │   │   ├── serve.mjs
│   │   │   │   ├── shoot.mjs
│   │   │   │   ├── workspace.mjs
│   │   │   │   └── worldflight-assert.mjs
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── FINGERPRINTS.md
│   │   │   ├── LICENSE.txt
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── yuanbao/   # 1 files
│   │   └── SKILL.md
│   └── DESCRIPTION.md
├── plugin-catalog/   # 418 files
│   ├── 0bull.yaml
│   ├── README.md
│   ├── adspirer.yaml
│   ├── afterforge.yaml
│   ├── agent-analytics.yaml
│   ├── agent-log.yaml
│   ├── agent-mail-gateway.yaml
│   ├── agent_memory_es.yaml
│   ├── agentchat.yaml
│   ├── agentplaybooks-memory.yaml
│   ├── agentplaybooks-tools.yaml
│   ├── agora.yaml
│   ├── ai-usage-tracker.yaml
│   ├── aihubmix.yaml
│   ├── android-emulator.yaml
│   ├── antigravity-agy.yaml
│   ├── antigravity-oauth.yaml
│   ├── antigravity-subscription-directsdk.yaml
│   ├── anyrouter.yaml
│   ├── anysearch.yaml
│   ├── apify.yaml
│   ├── ard-kit.yaml
│   ├── artifact-relay.yaml
│   ├── better-session-appearance.yaml
│   ├── billing.yaml
│   ├── biomimetic-brain.yaml
│   ├── birkin-mnemosyne.yaml
│   ├── blender.yaml
│   ├── blinkenbar.yaml
│   ├── boardstate.yaml
│   ├── bot-forge.yaml
│   ├── brain-graph.yaml
│   ├── brave-search.yaml
│   ├── bridge-adapter.yaml
│   ├── browserpaw.yaml
│   ├── bunny_space-platform.yaml
│   ├── by2kb.yaml
│   ├── camofox-human-auth.yaml
│   ├── carbonvoice-platform.yaml
│   ├── cashew.yaml
│   ├── cdp-manager.yaml
│   ├── chatto-platform.yaml
│   ├── chronicle.yaml
│   ├── cjk_sanitizer.yaml
│   ├── claude-subscription-directsdk.yaml
│   ├── clawchat.yaml
│   ├── clinepass.yaml
│   ├── cloudflare-sandbox.yaml
│   ├── cloudflare-workers-ai-provider.yaml
│   ├── coder.yaml
│   ├── cognee.yaml
│   ├── command-tray.yaml
│   ├── compact-reasoning-label.yaml
│   ├── compartment.yaml
│   ├── composer-modes.yaml
│   ├── corpus.yaml
│   ├── cortexlayer.yaml
│   ├── covision.yaml
│   ├── crawl4ai.yaml
│   ├── cron-bulletin.yaml
│   ├── crypto-prices.yaml
│   ├── custodian.yaml
│   ├── custom-dangerous-patterns.yaml
│   ├── dashboard-auth-ldap.yaml
│   ├── dashboard-button.yaml
│   ├── dashscope-image.yaml
│   ├── dashscope-video.yaml
│   ├── davinci-resolve.yaml
│   ├── debug-desk.yaml
│   ├── deepgram-voice.yaml
│   ├── deepinfra-sandbox.yaml
│   ├── deepseek-whale.yaml
│   ├── deja-memory.yaml
│   ├── desensitize.yaml
│   ├── deskrpg.yaml
│   ├── dexio.yaml
│   ├── diff-review.yaml
│   ├── document-reader.yaml
│   ├── done-bell.yaml
│   ├── drag-to-pin-session.yaml
│   ├── eatwise.yaml
│   ├── entropicmem.yaml
│   ├── epistemic-harness.yaml
│   ├── evalroute.yaml
│   ├── excel_line.yaml
│   ├── file-tray.yaml
│   ├── filebox.yaml
│   ├── financial-datasets.yaml
│   ├── fluxer-platform.yaml
│   ├── fmsg-platform.yaml
│   ├── foresee.yaml
│   ├── freight-reconciliation.yaml
│   ├── fusion.yaml
│   ├── gbrain-plugin.yaml
│   ├── gbrain-retrieval-reflex.yaml
│   ├── gemini-live-bridge.yaml
│   ├── gh-ref.yaml
│   ├── gigamail.yaml
│   ├── git-hook.yaml
│   ├── githermes.yaml
│   ├── github_app.yaml
│   ├── glasser.yaml
│   ├── gmail.yaml
│   ├── go-whatsapp.yaml
│   ├── gods-eye-view.yaml
│   ├── gondola-provider.yaml
│   ├── gonogo.yaml
│   ├── good-student.yaml
│   ├── grill-tab.yaml
│   ├── grok-acp.yaml
│   ├── groq-provider.yaml
│   ├── ha-sidebar-navigator.yaml
│   ├── hades-coding-workflows.yaml
│   ├── handflow.yaml
│   ├── health-data.yaml
│   ├── health-insights.yaml
│   ├── healthcare.yaml
│   ├── healthrelay.yaml
│   ├── herdr-auto-reconcile.yaml
│   ├── hermes-agent-builder.yaml
│   ├── hermes-anilist.yaml
│   ├── hermes-atoll.yaml
│   ├── hermes-auto-titler.yaml
│   ├── hermes-beads.yaml
│   ├── hermes-codex-resets.yaml
│   ├── hermes-council.yaml
│   ├── hermes-cron.yaml
│   ├── hermes-desktop-camera.yaml
│   ├── hermes-discord-rpc.yaml
│   ├── hermes-evolve.yaml
│   ├── hermes-herald.yaml
│   ├── hermes-impossibl.yaml
│   ├── hermes-insight.yaml
│   ├── hermes-iroh-interconnect.yaml
│   ├── hermes-jailbreak-kernel.yaml
│   ├── hermes-kame-api-rotation.yaml
│   ├── hermes-lcm-x.yaml
│   ├── hermes-ledgerline.yaml
│   ├── hermes-live-voice.yaml
│   ├── hermes-loadout.yaml
│   ├── hermes-memory-ui.yaml
│   ├── hermes-memory-wiki.yaml
│   ├── hermes-monitor.yaml
│   ├── hermes-monitoring-dashboard.yaml
│   ├── hermes-mpp.yaml
│   ├── hermes-muse-code.yaml
│   ├── hermes-newswire.yaml
│   ├── hermes-nous-prices.yaml
│   ├── hermes-office.yaml
│   ├── hermes-opper.yaml
│   ├── hermes-pets-all.yaml
│   ├── hermes-plugin-chrome-profiles.yaml
│   ├── hermes-plugin-gen.yaml
│   ├── hermes-plugin-guard.yaml
│   ├── hermes-plugin-netbox.yaml
│   ├── hermes-project-stewardship.yaml
│   ├── hermes-pubky.yaml
│   ├── hermes-resetwatch.yaml
│   ├── hermes-rich-ui.yaml
│   ├── hermes-routines.yaml
│   ├── hermes-rss.yaml
│   ├── hermes-rustpush-imessage.yaml
│   ├── hermes-security-audit.yaml
│   ├── hermes-self-healing-context.yaml
│   ├── hermes-session-diff.yaml
│   ├── hermes-session-reset-policy.yaml
│   ├── hermes-session-warmer.yaml
│   ├── hermes-sidepulse.yaml
│   ├── hermes-snapcompact.yaml
│   ├── hermes-speech.yaml
│   ├── hermes-ssh.yaml
│   ├── hermes-structured-aux-models.yaml
│   ├── hermes-subscription-meter.yaml
│   ├── hermes-switchyard.yaml
│   ├── hermes-t3-control.yaml
│   ├── hermes-tag.yaml
│   ├── hermes-tailscale.yaml
│   ├── hermes-talk.yaml
│   ├── hermes-telegram-business.yaml
│   ├── hermes-telemetry.yaml
│   ├── hermes-terminal.yaml
│   ├── hermes-toolsmith.yaml
│   ├── hermes-town.yaml
│   ├── hermes-trove.yaml
│   ├── hermes-windows-computer-use.yaml
│   ├── hermes-workbench.yaml
│   ├── hermes-worker-monitor.yaml
│   ├── hermes-workflows.yaml
│   ├── hermes-zh.yaml
│   ├── hicortex.yaml
│   ├── hindsight.yaml
│   ├── home-dashboard.yaml
│   ├── honcho.yaml
│   ├── hopper.yaml
│   ├── hud-teach.yaml
│   ├── icarus.yaml
│   ├── identity.yaml
│   ├── image-utils.yaml
│   ├── index-network.yaml
│   ├── infisical.yaml
│   ├── inkbox.yaml
│   ├── inline-platform.yaml
│   ├── intelligent-tool-break.yaml
│   ├── intelligent_memory.yaml
│   ├── iteration-budget-meter.yaml
│   ├── jackal-verified.yaml
│   ├── jekyll-hyde.yaml
│   ├── jev-agent-router.yaml
│   ├── jev-approvals.yaml
│   ├── jev-cron-gate.yaml
│   ├── jev-curator.yaml
│   ├── jev-effort-router.yaml
│   ├── jev-judge.yaml
│   ├── jev-mcp-router.yaml
│   ├── jev-memory-selector.yaml
│   ├── jev-model-router.yaml
│   ├── jev-skill-router-mcp.yaml
│   ├── jev-skill-router.yaml
│   ├── jev-typesafe.yaml
│   ├── jev.yaml
│   ├── jira-browser.yaml
│   ├── job-search.yaml
│   ├── jp-charts.yaml
│   ├── jp-corporate.yaml
│   ├── jp-egov-law.yaml
│   ├── jp-estat.yaml
│   ├── junie-acp.yaml
│   ├── kanban-gantt.yaml
│   ├── kanban-live-gantt.yaml
│   ├── kanban-task-threads.yaml
│   ├── kimi-code-delegate.yaml
│   ├── kiro-acp.yaml
│   ├── kiro-provider.yaml
│   ├── kiwi.yaml
│   ├── kuma.yaml
│   ├── lancedb-suite.yaml
│   ├── lancedb.yaml
│   ├── letsfg.yaml
│   ├── lib-docs.yaml
│   ├── linkup.yaml
│   ├── little-canary.yaml
│   ├── live-time.yaml
│   ├── local-system-one-hermes.yaml
│   ├── local_knowledge.yaml
│   ├── localsend.yaml
│   ├── lumberroom.yaml
│   ├── made-shelf.yaml
│   ├── markdown-new.yaml
│   ├── markifact.yaml
│   ├── meeting-overlay.yaml
│   ├── mem-os.yaml
│   ├── memanto.yaml
│   ├── memex8.yaml
│   ├── memlock.yaml
│   ├── memobase.yaml
│   ├── memory-review.yaml
│   ├── memory-rewind.yaml
│   ├── memory-zvec.yaml
│   ├── memtomem.yaml
│   ├── mermail.yaml
│   ├── metamask-wallet.yaml
│   ├── metronix.yaml
│   ├── microsoft365.yaml
│   ├── mindgraph.yaml
│   ├── minecraft-platform.yaml
│   ├── minimax-image.yaml
│   ├── minimax-search.yaml
│   ├── minimax-video.yaml
│   ├── mnemostack.yaml
│   ├── mnemosyne-dashboard.yaml
│   ├── mnemosyne.yaml
│   ├── model-usage-status.yaml
│   ├── morning-briefing.yaml
│   ├── mrscraper.yaml
│   ├── my-github.yaml
│   ├── mybot-farm.yaml
│   ├── nachos.yaml
│   ├── needs-you.yaml
│   ├── nerve.yaml
│   ├── next-prompt.yaml
│   ├── nextdns.yaml
│   ├── node-search.yaml
│   ├── ntfy-approval.yaml
│   ├── nvidia-app.yaml
│   ├── nvidia-broadcast.yaml
│   ├── obsidian-memory.yaml
│   ├── oc-free-provider.yaml
│   ├── omnivoice.yaml
│   ├── opaque-composer.yaml
│   ├── openalex.yaml
│   ├── openltm.yaml
│   ├── openmail.yaml
│   ├── openrouter-picker.yaml
│   ├── openrouter-voice.yaml
│   ├── openspec.yaml
│   ├── optmem-hermes.yaml
│   ├── orbit-desktop.yaml
│   ├── orcaslicer.yaml
│   ├── osv-ref.yaml
│   ├── parallel-search.yaml
│   ├── parrotnotes.yaml
│   ├── pcs-security-tls-posture.yaml
│   ├── pep-ref.yaml
│   ├── pinned-folders.yaml
│   ├── pixel-worlds.yaml
│   ├── plan-mode.yaml
│   ├── pocket-watch.yaml
│   ├── pricewin.yaml
│   ├── prism.yaml
│   ├── profile-pane.yaml
│   ├── prompt-enhance.yaml
│   ├── prompt-enhancer.yaml
│   ├── prompt-optimizer.yaml
│   ├── prompt-pocket.yaml
│   ├── prompt-snippets.yaml
│   ├── prompt-studio.yaml
│   ├── prompt-tray.yaml
│   ├── protean-model-sync.yaml
│   ├── protean-ordaprompt.yaml
│   ├── protean-subagent-viewer.yaml
│   ├── provider-copy.yaml
│   ├── provider-status.yaml
│   ├── provider-usage.yaml
│   ├── pstack.yaml
│   ├── qdrant.yaml
│   ├── quota.yaml
│   ├── reaction-feedback.yaml
│   ├── reading-buddy.yaml
│   ├── reasoning-switch.yaml
│   ├── recency-anchor.yaml
│   ├── remarkable.yaml
│   ├── reme.yaml
│   ├── removed.yaml
│   ├── replaid.yaml
│   ├── rfc-ref.yaml
│   ├── rocketchat-platform.yaml
│   ├── rss-reader.yaml
│   ├── rtk-rewrite-docker.yaml
│   ├── rtk-rewrite.yaml
│   ├── s3.yaml
│   ├── sabi-metadata.yaml
│   ├── search1api.yaml
│   ├── secret-drop.yaml
│   ├── secret-handoff.yaml
│   ├── secure-env-ingress.yaml
│   ├── self-wake.yaml
│   ├── sendblue.yaml
│   ├── serpapi.yaml
│   ├── session-dashboard.yaml
│   ├── session-ref.yaml
│   ├── session-styler.yaml
│   ├── shodan.yaml
│   ├── sidebar-cycle.yaml
│   ├── sidebar-manager.yaml
│   ├── sigrex.yaml
│   ├── sketch-pad.yaml
│   ├── skill-retrieval.yaml
│   ├── skill-router.yaml
│   ├── snag-shelf.yaml
│   ├── snyk.yaml
│   ├── source-tray.yaml
│   ├── spectator.yaml
│   ├── spotify-desktop.yaml
│   ├── sticky-notes.yaml
│   ├── storm-fusion-research.yaml
│   ├── sugar.yaml
│   ├── supermemory.yaml
│   ├── t3-code-theme.yaml
│   ├── tailgate.yaml
│   ├── tam.yaml
│   ├── tamahermes.yaml
│   ├── telegram-notify.yaml
│   ├── telegram_dashboard_probe.yaml
│   ├── telnyx-provider.yaml
│   ├── thomas.yaml
│   ├── time-gap.yaml
│   ├── titanos-mcp.yaml
│   ├── tokenwatch.yaml
│   ├── tool-slimmer.yaml
│   ├── toolaria.yaml
│   ├── touchdesigner.yaml
│   ├── turn-usage.yaml
│   ├── twenty-crm.yaml
│   ├── typesafe-skill-router.yaml
│   ├── umt.yaml
│   ├── unbrowse.yaml
│   ├── unitares.yaml
│   ├── usage-stats.yaml
│   ├── vaultknox.yaml
│   ├── vaultwarden.yaml
│   ├── vector-platform.yaml
│   ├── vet402.yaml
│   ├── vidiq.yaml
│   ├── vk-platform.yaml
│   ├── voice-call-timeout.yaml
│   ├── volcengine-voice.yaml
│   ├── vornik-companion.yaml
│   ├── watchline.yaml
│   ├── weather.yaml
│   ├── web-defuddle.yaml
│   ├── web-meta-ai.yaml
│   ├── web-octen.yaml
│   ├── web-ollama-cloud.yaml
│   ├── web-oxylabs.yaml
│   ├── web-search-plus.yaml
│   ├── web-serply.yaml
│   ├── web-toon.yaml
│   ├── web-venice.yaml
│   ├── wechat-social-assistant.yaml
│   ├── whatsapp-agent-platform.yaml
│   ├── wiki-ref.yaml
│   ├── woof.yaml
│   ├── xmemo.yaml
│   ├── yantrikdb-hermes-dashboard.yaml
│   ├── yantrikdb.yaml
│   ├── yolo-auto.yaml
│   ├── you.yaml
│   └── zerosignal.yaml
├── plugins/   # 363 files, 18 dirs
│   ├── browser/   # 10 files, 3 dirs
│   │   ├── browser_use/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── browserbase/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── firecrawl/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   └── _common.py
│   ├── context_engine/   # 1 files
│   │   └── __init__.py
│   ├── cron_providers/   # 5 files, 1 dirs
│   │   ├── chronos/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── _nas_client.py
│   │   │   ├── plugin.yaml
│   │   │   └── verify.py
│   │   └── __init__.py
│   ├── dashboard_auth/   # 11 files, 5 dirs
│   │   ├── basic/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── drain/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── nous/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── self_hosted/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── supabase/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   └── _shared.py
│   ├── disk-cleanup/   # 4 files
│   │   ├── README.md
│   │   ├── __init__.py
│   │   ├── disk_cleanup.py
│   │   └── plugin.yaml
│   ├── google_meet/   # 18 files, 2 dirs
│   │   ├── node/   # 6 files
│   │   │   ├── __init__.py
│   │   │   ├── cli.py
│   │   │   ├── client.py
│   │   │   ├── protocol.py
│   │   │   ├── registry.py
│   │   │   └── server.py
│   │   ├── realtime/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── openai_client.py
│   │   ├── README.md
│   │   ├── SKILL.md
│   │   ├── __init__.py
│   │   ├── _jsonfile.py
│   │   ├── audio_bridge.py
│   │   ├── cli.py
│   │   ├── meet_bot.py
│   │   ├── plugin.yaml
│   │   ├── process_manager.py
│   │   └── tools.py
│   ├── hermes-achievements/   # 7 files, 3 dirs
│   │   ├── dashboard/   # 2 files
│   │   │   ├── manifest.json
│   │   │   └── plugin_api.py
│   │   ├── docs/   # 2 files, 1 dirs
│   │   │   └── assets/   # 2 files
│   │   │       ├── achievements-dashboard-hd.png
│   │   │       └── achievements-tier-showcase-hd.png
│   │   ├── tests/   # 1 files
│   │   │   └── test_achievement_engine.py
│   │   ├── LICENSE
│   │   └── README.md
│   ├── image_gen/   # 17 files, 8 dirs
│   │   ├── deepinfra/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── fal/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── krea/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── meta-ai/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── openai/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── openai-codex/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── openrouter/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── xai/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   └── _common.py
│   ├── kanban/   # 3 files, 2 dirs
│   │   ├── dashboard/   # 2 files
│   │   │   ├── manifest.json
│   │   │   └── plugin_api.py
│   │   └── systemd/   # 1 files
│   │       └── hermes-kanban-dispatcher.service
│   ├── memory/   # 26 files, 5 dirs
│   │   ├── byterover/   # 3 files
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── holographic/   # 6 files
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   ├── holographic.py
│   │   │   ├── plugin.yaml
│   │   │   ├── retrieval.py
│   │   │   └── store.py
│   │   ├── mem0/   # 7 files
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   ├── _backend.py
│   │   │   ├── _openai_llm.py
│   │   │   ├── _oss_providers.py
│   │   │   ├── _setup.py
│   │   │   └── plugin.yaml
│   │   ├── openviking/   # 4 files
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   ├── _setup.py
│   │   │   └── plugin.yaml
│   │   ├── retaindb/   # 3 files
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── __init__.py
│   │   ├── config_schema.py
│   │   └── query_rewrite.py
│   ├── model-providers/   # 79 files, 39 dirs
│   │   ├── actual/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── ai-gateway/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── alibaba/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── alibaba-coding-plan/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── anthropic/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── arcee/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── azure-foundry/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── bedrock/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── commandcode/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── copilot/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── copilot-acp/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── custom/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── deepinfra/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── deepseek/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── fireworks/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── gemini/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── gmi/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── huggingface/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── kilocode/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── kimi-coding/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── meta-ai/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── minerva/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── minimax/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── nebius-token-factory/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── nous/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── novita/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── nvidia/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── ollama-cloud/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── openai-codex/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── opencode-zen/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── openrouter/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── qwen-oauth/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── router/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── stepfun/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── upstage/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── vertex/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── xai/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── xiaomi/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── zai/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   └── README.md
│   ├── observability/   # 3 files, 1 dirs
│   │   └── langfuse/   # 3 files
│   │       ├── README.md
│   │       ├── __init__.py
│   │       └── plugin.yaml
│   ├── platforms/   # 110 files, 22 dirs
│   │   ├── a2a/   # 8 files
│   │   │   ├── DESIGN.md
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── plugin.yaml
│   │   │   ├── protocol.py
│   │   │   ├── security.py
│   │   │   └── tools.py
│   │   ├── buzz/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── nostr_auth.py
│   │   │   └── plugin.yaml
│   │   ├── dingtalk/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── inbound.py
│   │   │   └── plugin.yaml
│   │   ├── discord/   # 7 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── adapter_media.py
│   │   │   ├── ffmpeg_utils.py
│   │   │   ├── plugin.yaml
│   │   │   ├── recovery.py
│   │   │   └── voice_mixer.py
│   │   ├── email/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── feishu/   # 7 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── feishu_admission_diagnostics.py
│   │   │   ├── feishu_comment.py
│   │   │   ├── feishu_comment_rules.py
│   │   │   ├── feishu_meeting_invite.py
│   │   │   └── plugin.yaml
│   │   ├── google_chat/   # 6 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── cards.py
│   │   │   ├── oauth.py
│   │   │   ├── plugin.yaml
│   │   │   └── setup_files.py
│   │   ├── homeassistant/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── irc/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── line/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── matrix/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── plugin.yaml
│   │   │   └── voice_mention.py
│   │   ├── mattermost/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── ntfy/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── photon/   # 15 files, 1 dirs
│   │   │   ├── sidecar/   # 8 files
│   │   │   │   ├── .gitignore
│   │   │   │   ├── README.md
│   │   │   │   ├── index.mjs
│   │   │   │   ├── package-lock.json
│   │   │   │   ├── package.json
│   │   │   │   ├── patch-spectrum-mixed-attachments.mjs
│   │   │   │   ├── send-format.mjs
│   │   │   │   └── stream-staleness.mjs
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── auth.py
│   │   │   ├── cli.py
│   │   │   ├── plugin.yaml
│   │   │   └── sidecar_paths.py
│   │   ├── raft/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── simplex/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── slack/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── block_kit.py
│   │   │   └── plugin.yaml
│   │   ├── sms/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   └── plugin.yaml
│   │   ├── teams/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── plugin.yaml
│   │   │   └── summary_writer.py
│   │   ├── telegram/   # 9 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── inline_picker.py
│   │   │   ├── plugin.yaml
│   │   │   ├── telegram_context.py
│   │   │   ├── telegram_entities.py
│   │   │   ├── telegram_ids.py
│   │   │   ├── telegram_network.py
│   │   │   └── update_admission.py
│   │   ├── wecom/   # 8 files
│   │   │   ├── __init__.py
│   │   │   ├── adapter.py
│   │   │   ├── callback_adapter.py
│   │   │   ├── media.py
│   │   │   ├── plugin.yaml
│   │   │   ├── send_queue.py
│   │   │   ├── streaming.py
│   │   │   └── wecom_crypto.py
│   │   └── whatsapp/   # 3 files
│   │       ├── __init__.py
│   │       ├── adapter.py
│   │       └── plugin.yaml
│   ├── security-guidance/   # 6 files
│   │   ├── LICENSE
│   │   ├── NOTICE
│   │   ├── README.md
│   │   ├── __init__.py
│   │   ├── patterns.py
│   │   └── plugin.yaml
│   ├── spotify/   # 4 files
│   │   ├── __init__.py
│   │   ├── client.py
│   │   ├── plugin.yaml
│   │   └── tools.py
│   ├── teams_pipeline/   # 9 files
│   │   ├── __init__.py
│   │   ├── cli.py
│   │   ├── meetings.py
│   │   ├── models.py
│   │   ├── pipeline.py
│   │   ├── plugin.yaml
│   │   ├── runtime.py
│   │   ├── store.py
│   │   └── subscriptions.py
│   ├── video_gen/   # 8 files, 4 dirs
│   │   ├── deepinfra/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── fal/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   ├── openrouter/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── plugin.yaml
│   │   └── xai/   # 2 files
│   │       ├── __init__.py
│   │       └── plugin.yaml
│   ├── web/   # 37 files, 11 dirs
│   │   ├── brave_free/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── ddgs/   # 4 files
│   │   │   ├── __init__.py
│   │   │   ├── _search_worker.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── exa/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── firecrawl/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── keenable/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── openai_native/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── parallel/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── perplexity/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── searxng/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── tavily/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── xai/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── plugin.yaml
│   │   │   └── provider.py
│   │   ├── __init__.py
│   │   ├── _common.py
│   │   └── keyless_mcp.py
│   ├── AGENTS.md
│   ├── __init__.py
│   ├── plugin_loader.py
│   ├── plugin_storage.py
│   └── plugin_utils.py
├── pm/   # 54 files
│   ├── .lock.json.lock
│   ├── __init__.py
│   ├── _marker_eval.py
│   ├── _uv.py
│   ├── artifact-mirror.json
│   ├── artifact_mirror.py
│   ├── build_env.py
│   ├── build_operations.py
│   ├── cli.py
│   ├── client.py
│   ├── defaults.py
│   ├── download_state.py
│   ├── downloader.py
│   ├── environment.py
│   ├── environments.py
│   ├── environments_adopt.py
│   ├── extras.py
│   ├── features.py
│   ├── filesystem.py
│   ├── index_config.py
│   ├── install.py
│   ├── launch.py
│   ├── lock.json
│   ├── lock.py
│   ├── native_build.py
│   ├── network.py
│   ├── operations.py
│   ├── package.py
│   ├── packages.py
│   ├── paths.py
│   ├── plugin_declarations.py
│   ├── plugin_eviction.py
│   ├── plugin_inputs.py
│   ├── plugins_state.py
│   ├── progress.py
│   ├── publication.py
│   ├── pyproject.toml
│   ├── receipt.py
│   ├── recovery.py
│   ├── registry.py
│   ├── runtime.py
│   ├── runtime_stage.py
│   ├── security_packages.py
│   ├── shell.py
│   ├── store.py
│   ├── termux_libs.py
│   ├── termux_runtime_libs.json
│   ├── testenv.py
│   ├── update.py
│   ├── uv.lock
│   ├── uv_cache_prune.py
│   ├── worker.py
│   ├── worker_operations.py
│   └── workspace.py
├── providers/   # 3 files
│   ├── README.md
│   ├── __init__.py
│   └── base.py
├── scripts/   # 175 files, 10 dirs
│   ├── bundles/   # 14 files
│   │   ├── bytecode.py
│   │   ├── channel_artifacts.py
│   │   ├── desktop.py
│   │   ├── desktop_inputs.py
│   │   ├── desktop_prepare.py
│   │   ├── desktop_toolchain.py
│   │   ├── dmgbuild_diagnostics.py
│   │   ├── native.py
│   │   ├── native_build.py
│   │   ├── native_prepared.py
│   │   ├── payload.py
│   │   ├── release_artifacts.py
│   │   ├── set_dmg_volume_icon.sh
│   │   └── stage.py
│   ├── ci/   # 18 files
│   │   ├── archive_inputs.py
│   │   ├── assemble_review_comment.py
│   │   ├── check_lazy_deps_imports.py
│   │   ├── check_os_marker_fakes.py
│   │   ├── check_profile_archive_boundary.py
│   │   ├── check_public_surface.py
│   │   ├── classify_changes.py
│   │   ├── desktop_build_cache.py
│   │   ├── desktop_commands.py
│   │   ├── e2e_screenshot_status.py
│   │   ├── list_os_marked_tests.py
│   │   ├── live_comment.py
│   │   ├── lockfile_diff.py
│   │   ├── profile_scope_patterns.json
│   │   ├── python_packages.py
│   │   ├── required_results.py
│   │   ├── setup_toolchain.py
│   │   └── timings_report.py
│   ├── desktop-update/   # 7 files
│   │   ├── posix.sh
│   │   ├── repro.sh
│   │   ├── runtime.ps1
│   │   ├── serve-ui.py
│   │   ├── ui.html
│   │   ├── update-panel.js
│   │   └── windows.ps1
│   ├── observability/   # 2 files
│   │   ├── gateway_health_export_probe.py
│   │   └── otel_capture_collector.py
│   ├── releases/   # 28 files
│   │   ├── authors.py
│   │   ├── authors_legacy.py
│   │   ├── bundle_env.py
│   │   ├── channel_build.py
│   │   ├── channel_disposable.py
│   │   ├── channel_publish.py
│   │   ├── channel_releases.py
│   │   ├── channels.py
│   │   ├── commit_build.py
│   │   ├── darwin.py
│   │   ├── dispatch_log.py
│   │   ├── distance.py
│   │   ├── docker.py
│   │   ├── draft_warning.py
│   │   ├── entrypoint.py
│   │   ├── handoff.py
│   │   ├── job_groups.py
│   │   ├── pick_tags.py
│   │   ├── r2.py
│   │   ├── r2_multipart.py
│   │   ├── r2_scope.py
│   │   ├── semver.py
│   │   ├── sequencer.py
│   │   ├── stable.py
│   │   ├── stamping.py
│   │   ├── store.py
│   │   ├── upload_summary.py
│   │   └── versioning.py
│   ├── sandbox/   # 2 files
│   │   ├── generate-e2e-matrix.mjs
│   │   └── pick-release-tags.sh
│   ├── termux/   # 24 files
│   │   ├── assembly_permissions.sh
│   │   ├── build.py
│   │   ├── build_builder_image.sh
│   │   ├── build_config.sh
│   │   ├── build_cpython.sh
│   │   ├── build_deb.sh
│   │   ├── build_environment.py
│   │   ├── build_node.sh
│   │   ├── build_uv.sh
│   │   ├── build_wheels.py
│   │   ├── check_apt.sh
│   │   ├── check_deb.sh
│   │   ├── deb_version.py
│   │   ├── launchers.py
│   │   ├── payload_facts.py
│   │   ├── python_linkage.py
│   │   ├── retag_wheel.py
│   │   ├── stage_apt_repo.py
│   │   ├── stage_runtime_libs.py
│   │   ├── termux-builder.Dockerfile
│   │   ├── termux_build.sh
│   │   ├── termux_pkg_build.sh
│   │   ├── validate_installed.py
│   │   └── wheelhouse_cache.py
│   ├── tests/   # 2 files
│   │   ├── test-install-ps1-longpath.ps1
│   │   └── test-install-ps1-node-compatibility.ps1
│   ├── update-test/   # 5 files
│   │   ├── HANDOFF.md
│   │   ├── hermes-update-rehearsal.ps1
│   │   ├── hermes-update-rehearsal.sh
│   │   ├── smoke-test.ps1
│   │   └── smoke-test.sh
│   ├── whatsapp-bridge/   # 13 files
│   │   ├── allowlist.js
│   │   ├── allowlist.test.mjs
│   │   ├── bridge.js
│   │   ├── bridge.native.test.mjs
│   │   ├── bridge.reconnect.test.mjs
│   │   ├── bridge_helpers.js
│   │   ├── bridge_helpers.timestamp.test.mjs
│   │   ├── outbound_ids.js
│   │   ├── outbound_ids.test.mjs
│   │   ├── owner_message_gate.js
│   │   ├── owner_message_gate.test.mjs
│   │   ├── package-lock.json
│   │   └── package.json
│   ├── _activation.py
│   ├── _activation.sh
│   ├── aa_quality_sync.py
│   ├── add_contributor.py
│   ├── audit-old-updater-imports.py
│   ├── audit_pr_attribution.py
│   ├── build_model_catalog.py
│   ├── build_skills_index.py
│   ├── bundle-store-msixbundle.mjs
│   ├── capture-cage-terminal.sh
│   ├── check-case-collisions.py
│   ├── check-windows-footguns.py
│   ├── check_bash_shebangs.py
│   ├── check_config_yaml_writers.py
│   ├── check_no_tmp_literals.py
│   ├── check_profile_scope_patterns.py
│   ├── check_subprocess_stdin.py
│   ├── contributor_audit.py
│   ├── desktop-update.ps1
│   ├── dev-minimal-sandbox.sh
│   ├── dev-sandbox.sh
│   ├── discord-voice-doctor.py
│   ├── docker_config_migrate.py
│   ├── docker_rebootstrap_nous_session.py
│   ├── dump_desktop_slash_registry.py
│   ├── e2e_shared_metrics_staging.py
│   ├── gen-bootstrap-pins.py
│   ├── gen_gateway_contracts.py
│   ├── generate-icons.mjs
│   ├── generate_conformance_vectors.py
│   ├── generate_icons.py
│   ├── hermes-gateway
│   ├── install.cmd
│   ├── install.ps1
│   ├── install.sh
│   ├── iso-certify.py
│   ├── keystroke_diagnostic.py
│   ├── kill_modal.sh
│   ├── launch_capture_probe.sh
│   ├── lint_diff.py
│   ├── micro_compaction_report.py
│   ├── msix-shared.mjs
│   ├── probe_active_session_exclusivity.py
│   ├── profile-tui.py
│   ├── release-content-types.json
│   ├── release.py
│   ├── render-builds-table.py
│   ├── render_icons.py
│   ├── run-in-hermes-env
│   ├── run_tests.sh
│   ├── run_tests_parallel.py
│   ├── sample_and_compress.py
│   ├── smoke-payload.sh
│   ├── smoke_nemo_relay_shared_metrics.py
│   ├── stage-msixbundle.mjs
│   ├── validate_plugin_catalog.py
│   ├── verify-bootstrap-version-stamp.py
│   ├── windows-build-deps.ps1
│   ├── windows_e2e_harness.ps1
│   └── write_install_stamp.py
├── skills/   # 331 files, 13 dirs
│   ├── apple/   # 5 files, 4 dirs
│   │   ├── apple-notes/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── apple-reminders/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── findmy/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── imessage/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── autonomous-ai-agents/   # 27 files, 5 dirs
│   │   ├── claude-code/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── codex/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── computer-use/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── hermes-agent/   # 22 files, 2 dirs
│   │   │   ├── references/   # 18 files
│   │   │   │   ├── background-systems.md
│   │   │   │   ├── cli-reference.md
│   │   │   │   ├── configuration.md
│   │   │   │   ├── contributor-guide.md
│   │   │   │   ├── delegate-task-concurrency-diagnosis.md
│   │   │   │   ├── desktop-plugins.md
│   │   │   │   ├── native-mcp.md
│   │   │   │   ├── petdex.md
│   │   │   │   ├── portal-auth-for-third-party-apps.md
│   │   │   │   ├── project-context-files.md
│   │   │   │   ├── providers-and-models.md
│   │   │   │   ├── security-privacy.md
│   │   │   │   ├── slash-commands.md
│   │   │   │   ├── themes.md
│   │   │   │   ├── troubleshooting.md
│   │   │   │   ├── tui-widgets.md
│   │   │   │   ├── webhooks.md
│   │   │   │   └── windows-quirks.md
│   │   │   ├── templates/   # 3 files
│   │   │   │   ├── clock.mjs
│   │   │   │   ├── plugin.js
│   │   │   │   └── skin.yaml
│   │   │   └── SKILL.md
│   │   ├── opencode/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── creative/   # 155 files, 10 dirs
│   │   ├── architecture-diagram/   # 2 files, 1 dirs
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── template.html
│   │   │   └── SKILL.md
│   │   ├── ascii-video/   # 10 files, 1 dirs
│   │   │   ├── references/   # 8 files
│   │   │   │   ├── architecture.md
│   │   │   │   ├── composition.md
│   │   │   │   ├── effects.md
│   │   │   │   ├── inputs.md
│   │   │   │   ├── optimization.md
│   │   │   │   ├── scenes.md
│   │   │   │   ├── shaders.md
│   │   │   │   └── troubleshooting.md
│   │   │   ├── README.md
│   │   │   └── SKILL.md
│   │   ├── baoyu-infographic/   # 47 files, 1 dirs
│   │   │   ├── references/   # 45 files, 2 dirs
│   │   │   │   ├── layouts/   # 21 files
│   │   │   │   │   ├── bento-grid.md
│   │   │   │   │   ├── binary-comparison.md
│   │   │   │   │   ├── bridge.md
│   │   │   │   │   ├── circular-flow.md
│   │   │   │   │   ├── comic-strip.md
│   │   │   │   │   ├── comparison-matrix.md
│   │   │   │   │   ├── dashboard.md
│   │   │   │   │   ├── dense-modules.md
│   │   │   │   │   ├── funnel.md
│   │   │   │   │   ├── hierarchical-layers.md
│   │   │   │   │   ├── hub-spoke.md
│   │   │   │   │   ├── iceberg.md
│   │   │   │   │   ├── isometric-map.md
│   │   │   │   │   ├── jigsaw.md
│   │   │   │   │   ├── linear-progression.md
│   │   │   │   │   ├── periodic-table.md
│   │   │   │   │   ├── story-mountain.md
│   │   │   │   │   ├── structural-breakdown.md
│   │   │   │   │   ├── tree-branching.md
│   │   │   │   │   ├── venn-diagram.md
│   │   │   │   │   └── winding-roadmap.md
│   │   │   │   ├── styles/   # 21 files
│   │   │   │   │   ├── aged-academia.md
│   │   │   │   │   ├── bold-graphic.md
│   │   │   │   │   ├── chalkboard.md
│   │   │   │   │   ├── claymation.md
│   │   │   │   │   ├── corporate-memphis.md
│   │   │   │   │   ├── craft-handmade.md
│   │   │   │   │   ├── cyberpunk-neon.md
│   │   │   │   │   ├── hand-drawn-edu.md
│   │   │   │   │   ├── ikea-manual.md
│   │   │   │   │   ├── kawaii.md
│   │   │   │   │   ├── knolling.md
│   │   │   │   │   ├── lego-brick.md
│   │   │   │   │   ├── morandi-journal.md
│   │   │   │   │   ├── origami.md
│   │   │   │   │   ├── pixel-art.md
│   │   │   │   │   ├── pop-laboratory.md
│   │   │   │   │   ├── retro-pop-grid.md
│   │   │   │   │   ├── storybook-watercolor.md
│   │   │   │   │   ├── subway-map.md
│   │   │   │   │   ├── technical-schematic.md
│   │   │   │   │   └── ui-wireframe.md
│   │   │   │   ├── analysis-framework.md
│   │   │   │   ├── base-prompt.md
│   │   │   │   └── structured-content-template.md
│   │   │   ├── PORT_NOTES.md
│   │   │   └── SKILL.md
│   │   ├── claude-design/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── design-md/   # 2 files, 1 dirs
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── starter.md
│   │   │   └── SKILL.md
│   │   ├── humanizer/   # 2 files
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   ├── manim-video/   # 17 files, 2 dirs
│   │   │   ├── references/   # 14 files
│   │   │   │   ├── animation-design-thinking.md
│   │   │   │   ├── animations.md
│   │   │   │   ├── camera-and-3d.md
│   │   │   │   ├── decorations.md
│   │   │   │   ├── equations.md
│   │   │   │   ├── graphs-and-data.md
│   │   │   │   ├── mobjects.md
│   │   │   │   ├── paper-explainer.md
│   │   │   │   ├── production-quality.md
│   │   │   │   ├── rendering.md
│   │   │   │   ├── scene-planning.md
│   │   │   │   ├── troubleshooting.md
│   │   │   │   ├── updaters-and-trackers.md
│   │   │   │   └── visual-design.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── setup.sh
│   │   │   ├── README.md
│   │   │   └── SKILL.md
│   │   ├── p5js/   # 17 files, 3 dirs
│   │   │   ├── references/   # 10 files
│   │   │   │   ├── animation.md
│   │   │   │   ├── color-systems.md
│   │   │   │   ├── core-api.md
│   │   │   │   ├── export-pipeline.md
│   │   │   │   ├── interaction.md
│   │   │   │   ├── shapes-and-geometry.md
│   │   │   │   ├── troubleshooting.md
│   │   │   │   ├── typography.md
│   │   │   │   ├── visual-effects.md
│   │   │   │   └── webgl-and-3d.md
│   │   │   ├── scripts/   # 4 files
│   │   │   │   ├── export-frames.js
│   │   │   │   ├── render.sh
│   │   │   │   ├── serve.sh
│   │   │   │   └── setup.sh
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── viewer.html
│   │   │   ├── README.md
│   │   │   └── SKILL.md
│   │   ├── popular-web-designs/   # 55 files, 1 dirs
│   │   │   ├── templates/   # 54 files
│   │   │   │   ├── airbnb.md
│   │   │   │   ├── airtable.md
│   │   │   │   ├── apple.md
│   │   │   │   ├── bmw.md
│   │   │   │   ├── cal.md
│   │   │   │   ├── claude.md
│   │   │   │   ├── clay.md
│   │   │   │   ├── clickhouse.md
│   │   │   │   ├── cohere.md
│   │   │   │   ├── coinbase.md
│   │   │   │   ├── composio.md
│   │   │   │   ├── cursor.md
│   │   │   │   ├── elevenlabs.md
│   │   │   │   ├── expo.md
│   │   │   │   ├── figma.md
│   │   │   │   ├── framer.md
│   │   │   │   ├── hashicorp.md
│   │   │   │   ├── ibm.md
│   │   │   │   ├── intercom.md
│   │   │   │   ├── kraken.md
│   │   │   │   ├── linear.app.md
│   │   │   │   ├── lovable.md
│   │   │   │   ├── minimax.md
│   │   │   │   ├── mintlify.md
│   │   │   │   ├── miro.md
│   │   │   │   ├── mistral.ai.md
│   │   │   │   ├── mongodb.md
│   │   │   │   ├── notion.md
│   │   │   │   ├── nvidia.md
│   │   │   │   ├── ollama.md
│   │   │   │   ├── opencode.ai.md
│   │   │   │   ├── pinterest.md
│   │   │   │   ├── posthog.md
│   │   │   │   ├── raycast.md
│   │   │   │   ├── replicate.md
│   │   │   │   ├── resend.md
│   │   │   │   ├── revolut.md
│   │   │   │   ├── runwayml.md
│   │   │   │   ├── sanity.md
│   │   │   │   ├── sentry.md
│   │   │   │   ├── spacex.md
│   │   │   │   ├── spotify.md
│   │   │   │   ├── stripe.md
│   │   │   │   ├── supabase.md
│   │   │   │   ├── superhuman.md
│   │   │   │   ├── together.ai.md
│   │   │   │   ├── uber.md
│   │   │   │   ├── vercel.md
│   │   │   │   ├── voltagent.md
│   │   │   │   ├── warp.md
│   │   │   │   ├── webflow.md
│   │   │   │   ├── wise.md
│   │   │   │   ├── x.ai.md
│   │   │   │   └── zapier.md
│   │   │   └── SKILL.md
│   │   ├── songwriting-and-ai-music/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── devops/   # 1 files, 1 dirs
│   │   └── sdlc-review/   # 1 files
│   │       └── SKILL.md
│   ├── email/   # 5 files, 2 dirs
│   │   ├── email-inbox-triage/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── himalaya/   # 3 files, 1 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── configuration.md
│   │   │   │   └── message-composition.md
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── index-cache/   # 3 files
│   │   ├── anthropics_skills_skills_.json
│   │   ├── lobehub_index.json
│   │   └── openai_skills_skills_.json
│   ├── media/   # 6 files, 3 dirs
│   │   ├── gif-search/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── songsee/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── youtube-content/   # 3 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── output-formats.md
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── fetch_transcript.py
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── note-taking/   # 2 files, 1 dirs
│   │   ├── obsidian/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── productivity/   # 81 files, 14 dirs
│   │   ├── airtable/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── box/   # 11 files, 1 dirs
│   │   │   ├── references/   # 10 files
│   │   │   │   ├── bulk-operations.md
│   │   │   │   ├── cli-guide.md
│   │   │   │   ├── content-workflows.md
│   │   │   │   ├── hubs.md
│   │   │   │   ├── oauth-setup.md
│   │   │   │   ├── rest-api.md
│   │   │   │   ├── sdk-development.md
│   │   │   │   ├── search-and-ai.md
│   │   │   │   ├── troubleshooting.md
│   │   │   │   └── webhooks-and-events.md
│   │   │   └── SKILL.md
│   │   ├── document-to-action-items/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── docx/   # 12 files, 3 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── revisions-and-comments.md
│   │   │   ├── scripts/   # 8 files
│   │   │   │   ├── docx_comments.py
│   │   │   │   ├── docx_common.py
│   │   │   │   ├── docx_create.py
│   │   │   │   ├── docx_edit.py
│   │   │   │   ├── docx_read.py
│   │   │   │   ├── docx_revisions.py
│   │   │   │   ├── docx_template.py
│   │   │   │   └── docx_validate.py
│   │   │   ├── tests/   # 1 files
│   │   │   │   └── test_docx_skill.py
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   ├── google-workspace/   # 7 files, 2 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── daily-brief.md
│   │   │   │   └── gmail-search-syntax.md
│   │   │   ├── scripts/   # 4 files
│   │   │   │   ├── _hermes_home.py
│   │   │   │   ├── google_api.py
│   │   │   │   ├── gws_bridge.py
│   │   │   │   └── setup.py
│   │   │   └── SKILL.md
│   │   ├── maps/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── maps_client.py
│   │   │   └── SKILL.md
│   │   ├── meeting-action-items/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── notion/   # 2 files, 1 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── block-types.md
│   │   │   └── SKILL.md
│   │   ├── pdf/   # 21 files, 3 dirs
│   │   │   ├── references/   # 3 files
│   │   │   │   ├── forms.md
│   │   │   │   ├── nano-pdf-editing.md
│   │   │   │   └── ocr-extraction.md
│   │   │   ├── scripts/   # 15 files
│   │   │   │   ├── _raster.py
│   │   │   │   ├── extract_marker.py
│   │   │   │   ├── extract_pymupdf.py
│   │   │   │   ├── pdf_create.py
│   │   │   │   ├── pdf_fill_form.py
│   │   │   │   ├── pdf_form_layout.py
│   │   │   │   ├── pdf_make_form.py
│   │   │   │   ├── pdf_merge.py
│   │   │   │   ├── pdf_meta.py
│   │   │   │   ├── pdf_page_image.py
│   │   │   │   ├── pdf_read.py
│   │   │   │   ├── pdf_secure.py
│   │   │   │   ├── pdf_split.py
│   │   │   │   ├── pdf_stamp.py
│   │   │   │   └── pdf_watermark.py
│   │   │   ├── tests/   # 1 files
│   │   │   │   └── test_pdf_skill.py
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   ├── powerpoint/   # 8 files, 2 dirs
│   │   │   ├── scripts/   # 5 files
│   │   │   │   ├── pptx_create.py
│   │   │   │   ├── pptx_edit.py
│   │   │   │   ├── pptx_from_template.py
│   │   │   │   ├── pptx_read.py
│   │   │   │   └── pptx_render.py
│   │   │   ├── tests/   # 1 files
│   │   │   │   └── test_powerpoint_skill.py
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   ├── product-price-monitor/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── teams-meeting-pipeline/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── weekly-review-planning/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── xlsx/   # 11 files, 3 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── restructuring.md
│   │   │   ├── scripts/   # 7 files
│   │   │   │   ├── csv_to_xlsx.py
│   │   │   │   ├── xlsx_create.py
│   │   │   │   ├── xlsx_edit.py
│   │   │   │   ├── xlsx_read.py
│   │   │   │   ├── xlsx_recalc.py
│   │   │   │   ├── xlsx_restructure.py
│   │   │   │   └── xlsx_to_csv.py
│   │   │   ├── tests/   # 1 files
│   │   │   │   └── test_xlsx_skill.py
│   │   │   ├── LICENSE
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── research/   # 10 files, 4 dirs
│   │   ├── arxiv/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── search_arxiv.py
│   │   │   └── SKILL.md
│   │   ├── competitor-news-monitor/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── grounded-citations/   # 5 files, 2 dirs
│   │   │   ├── references/   # 2 files
│   │   │   │   ├── citation-formats.md
│   │   │   │   └── grounding-rationale.md
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── _hermes_home.py
│   │   │   │   └── sources.py
│   │   │   └── SKILL.md
│   │   ├── llm-wiki/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── social-media/   # 2 files, 1 dirs
│   │   ├── xurl/   # 1 files
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   ├── software-development/   # 30 files, 12 dirs
│   │   ├── codebase-inspection/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── dogfood/   # 3 files, 2 dirs
│   │   │   ├── references/   # 1 files
│   │   │   │   └── issue-taxonomy.md
│   │   │   ├── templates/   # 1 files
│   │   │   │   └── dogfood-report-template.md
│   │   │   └── SKILL.md
│   │   ├── github/   # 17 files, 3 dirs
│   │   │   ├── references/   # 10 files
│   │   │   │   ├── auth.md
│   │   │   │   ├── ci-troubleshooting.md
│   │   │   │   ├── code-review.md
│   │   │   │   ├── conventional-commits.md
│   │   │   │   ├── github-api-cheatsheet.md
│   │   │   │   ├── issue-to-pr.md
│   │   │   │   ├── issues.md
│   │   │   │   ├── pr-workflow.md
│   │   │   │   ├── repo-management.md
│   │   │   │   └── review-output-template.md
│   │   │   ├── scripts/   # 2 files
│   │   │   │   ├── gh-env.sh
│   │   │   │   └── git-credential-token.py
│   │   │   ├── templates/   # 4 files
│   │   │   │   ├── bug-report.md
│   │   │   │   ├── feature-request.md
│   │   │   │   ├── pr-body-bugfix.md
│   │   │   │   └── pr-body-feature.md
│   │   │   └── SKILL.md
│   │   ├── hermes-agent-skill-authoring/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── inspecting-hermes-desktop-dom/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── node-inspect-debugger/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── python-debugpy/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── requesting-code-review/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── simplify-code/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── spike/   # 1 files
│   │   │   └── SKILL.md
│   │   ├── systematic-debugging/   # 1 files
│   │   │   └── SKILL.md
│   │   └── test-driven-development/   # 1 files
│   │       └── SKILL.md
│   ├── web/   # 3 files, 1 dirs
│   │   ├── blocked-page-recovery/   # 2 files, 1 dirs
│   │   │   ├── scripts/   # 1 files
│   │   │   │   └── recover_page.py
│   │   │   └── SKILL.md
│   │   └── DESCRIPTION.md
│   └── AGENTS.md
├── tests/   # 5731 files, 37 dirs
│   ├── _fixtures/   # 4 files
│   │   ├── __init__.py
│   │   ├── env_filter.py
│   │   ├── live_system_guard.py
│   │   └── platform_gating.py
│   ├── acp_adapter/   # 29 files
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_acp_commands.py
│   │   ├── test_acp_dashboard_model_switch_validation.py
│   │   ├── test_acp_images.py
│   │   ├── test_acp_logging_redaction.py
│   │   ├── test_acp_mcp_discovery.py
│   │   ├── test_approval_isolation.py
│   │   ├── test_auth.py
│   │   ├── test_detect_provider_entra.py
│   │   ├── test_edit_approval.py
│   │   ├── test_empty_session_persistence.py
│   │   ├── test_entry.py
│   │   ├── test_events.py
│   │   ├── test_failed_turn_closure.py
│   │   ├── test_finish_turn_finally.py
│   │   ├── test_mcp_e2e.py
│   │   ├── test_named_provider_catalogs.py
│   │   ├── test_permissions.py
│   │   ├── test_ping_suppression.py
│   │   ├── test_runtime_identity.py
│   │   ├── test_server.py
│   │   ├── test_session.py
│   │   ├── test_session_construction_off_loop.py
│   │   ├── test_session_cwd_column.py
│   │   ├── test_session_db_private_access.py
│   │   ├── test_session_provenance.py
│   │   ├── test_session_reasoning_config.py
│   │   └── test_tools.py
│   ├── agent/   # 958 files, 2 dirs
│   │   ├── lsp/   # 30 files
│   │   │   ├── __init__.py
│   │   │   ├── _mock_lsp_server.py
│   │   │   ├── test_backend_gate.py
│   │   │   ├── test_broken_set.py
│   │   │   ├── test_client_e2e.py
│   │   │   ├── test_compound_extensions.py
│   │   │   ├── test_custom_servers.py
│   │   │   ├── test_delta_key.py
│   │   │   ├── test_diagnostics_field.py
│   │   │   ├── test_eventlog.py
│   │   │   ├── test_incremental_unicode.py
│   │   │   ├── test_install_and_lint_fixes.py
│   │   │   ├── test_lifecycle.py
│   │   │   ├── test_manager_locking.py
│   │   │   ├── test_multi_root.py
│   │   │   ├── test_nested_root_current_diagnostics.py
│   │   │   ├── test_powershell_server.py
│   │   │   ├── test_protocol.py
│   │   │   ├── test_python_discovery.py
│   │   │   ├── test_reporter.py
│   │   │   ├── test_root_policy.py
│   │   │   ├── test_service.py
│   │   │   ├── test_shell_linter_lsp_skip.py
│   │   │   ├── test_stale_diagnostics.py
│   │   │   ├── test_versionless_push_during_send.py
│   │   │   ├── test_vue_server.py
│   │   │   ├── test_windows_binary_resolution.py
│   │   │   ├── test_workspace.py
│   │   │   ├── test_workspace_release.py
│   │   │   └── test_workspace_trust.py
│   │   ├── transports/   # 20 files
│   │   │   ├── __init__.py
│   │   │   ├── test_bedrock_transport.py
│   │   │   ├── test_chat_completions.py
│   │   │   ├── test_chat_completions_empty_tool_calls.py
│   │   │   ├── test_chat_completions_reasoning_details_replay.py
│   │   │   ├── test_chat_completions_xai_tool_search_alias.py
│   │   │   ├── test_codex_app_server.py
│   │   │   ├── test_codex_app_server_runtime.py
│   │   │   ├── test_codex_app_server_session.py
│   │   │   ├── test_codex_event_projector.py
│   │   │   ├── test_codex_transport.py
│   │   │   ├── test_codex_worker_mcp_overrides.py
│   │   │   ├── test_finish_reason_normalization.py
│   │   │   ├── test_hermes_tools_mcp_server.py
│   │   │   ├── test_meta_codex_cache.py
│   │   │   ├── test_plugin_transport_api_mode.py
│   │   │   ├── test_reasoning_effort_sibling_sites.py
│   │   │   ├── test_router_codex_efforts.py
│   │   │   ├── test_transport.py
│   │   │   └── test_types.py
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── metadata_transport.py
│   │   ├── repro_image_shrink_brick.py
│   │   ├── test_413_compression.py
│   │   ├── test_413_image_payload_recovery.py
│   │   ├── test_860_dedup.py
│   │   ├── test_abbble_billing.py
│   │   ├── test_account_policy_block.py
│   │   ├── test_account_usage.py
│   │   ├── test_account_usage_fetch.py
│   │   ├── test_acp_openai_bridge.py
│   │   ├── test_acp_provider_rails.py
│   │   ├── test_actual_auxiliary_routing.py
│   │   ├── test_agent_guardrails.py
│   │   ├── test_anthropic_adapter.py
│   │   ├── test_anthropic_adapter_extra_headers.py
│   │   ├── test_anthropic_billing_guidance.py
│   │   ├── test_anthropic_borrowed_row_authority.py
│   │   ├── test_anthropic_client_auth.py
│   │   ├── test_anthropic_credential_persist_failure.py
│   │   ├── test_anthropic_dead_grant_hints.py
│   │   ├── test_anthropic_external_login_optout.py
│   │   ├── test_anthropic_keychain.py
│   │   ├── test_anthropic_kimi_signed_thinking_replay.py
│   │   ├── test_anthropic_kwargs_sanitize.py
│   │   ├── test_anthropic_mcp_prefix_strip.py
│   │   ├── test_anthropic_message_stop.py
│   │   ├── test_anthropic_mid_tool_call_drop.py
│   │   ├── test_anthropic_model_cooldowns.py
│   │   ├── test_anthropic_oauth_pkce.py
│   │   ├── test_anthropic_oauth_stress.py
│   │   ├── test_anthropic_oauth_ua_prefix.py
│   │   ├── test_anthropic_output_field_leak.py
│   │   ├── test_anthropic_owned_routing.py
│   │   ├── test_anthropic_preserved_thinking_replay.py
│   │   ├── test_anthropic_prompt_cache_policy.py
│   │   ├── test_anthropic_request_blank_block_guard.py
│   │   ├── test_anthropic_request_client_reuse.py
│   │   ├── test_anthropic_route_oauth_identity.py
│   │   ├── test_anthropic_spent_rotation_verdict.py
│   │   ├── test_anthropic_stream_fallbacks.py
│   │   ├── test_anthropic_structured_output.py
│   │   ├── test_anthropic_thinking_block_order.py
│   │   ├── test_anthropic_thinking_disable.py
│   │   ├── test_anthropic_third_party_oauth_guard.py
│   │   ├── test_anthropic_token_scope_isolation.py
│   │   ├── test_anthropic_truncation_continuation.py
│   │   ├── test_anthropic_whitespace_text_blocks.py
│   │   ├── test_api_content_row_addressed_backfill.py
│   │   ├── test_api_content_sidecar.py
│   │   ├── test_api_max_retries_config.py
│   │   ├── test_arcee_trinity_overrides.py
│   │   ├── test_astra_baseline_runtime.py
│   │   ├── test_astra_oauth_native_compaction.py
│   │   ├── test_async_httpx_del_neuter.py
│   │   ├── test_async_token_accounting.py
│   │   ├── test_async_utils.py
│   │   ├── test_auth_provider_failover.py
│   │   ├── test_authorization_gate.py
│   │   ├── test_aux_affordable_402_retry.py
│   │   ├── test_aux_progress_streaming.py
│   │   ├── test_aux_relay_progress_seam.py
│   │   ├── test_aux_session_endpoint_affinity.py
│   │   ├── test_aux_stream_host_deadline.py
│   │   ├── test_aux_stream_host_deadline_sibling_wires.py
│   │   ├── test_auxiliary_anthropic_pool_fallback_regression.py
│   │   ├── test_auxiliary_auth_rung_fallthrough.py
│   │   ├── test_auxiliary_auto_never_guesses_provider.py
│   │   ├── test_auxiliary_auto_route_xai_oauth_refresh.py
│   │   ├── test_auxiliary_client.py
│   │   ├── test_auxiliary_client_anthropic_custom.py
│   │   ├── test_auxiliary_client_azure_foundry.py
│   │   ├── test_auxiliary_client_base_url_host_validation.py
│   │   ├── test_auxiliary_client_bootstrap_skew.py
│   │   ├── test_auxiliary_client_cache_eviction.py
│   │   ├── test_auxiliary_client_cache_follows_credential.py
│   │   ├── test_auxiliary_client_nous_401_cache_key.py
│   │   ├── test_auxiliary_client_proxy_env.py
│   │   ├── test_auxiliary_client_resolve_dedup.py
│   │   ├── test_auxiliary_client_ssl_verify.py
│   │   ├── test_auxiliary_client_xai_oauth_recovery.py
│   │   ├── test_auxiliary_compression_timeout_floor.py
│   │   ├── test_auxiliary_concurrency.py
│   │   ├── test_auxiliary_error_classification.py
│   │   ├── test_auxiliary_explicit_base_anthropic.py
│   │   ├── test_auxiliary_explicit_cancellation.py
│   │   ├── test_auxiliary_fallback_multihop.py
│   │   ├── test_auxiliary_hooks.py
│   │   ├── test_auxiliary_main_first.py
│   │   ├── test_auxiliary_named_custom_providers.py
│   │   ├── test_auxiliary_ollama_local_provider.py
│   │   ├── test_auxiliary_opencode_routing.py
│   │   ├── test_auxiliary_openrouter_max_tokens.py
│   │   ├── test_auxiliary_parameter_rung_chaining.py
│   │   ├── test_auxiliary_provider_supplied_client.py
│   │   ├── test_auxiliary_reasoning_catalog_floor.py
│   │   ├── test_auxiliary_reasoning_field_rejection_retry.py
│   │   ├── test_auxiliary_reasoning_floor.py
│   │   ├── test_auxiliary_relay.py
│   │   ├── test_auxiliary_runtime_cache_key.py
│   │   ├── test_auxiliary_structured_output.py
│   │   ├── test_auxiliary_title_timeout_bound.py
│   │   ├── test_auxiliary_transient_retry.py
│   │   ├── test_auxiliary_transport_autodetect.py
│   │   ├── test_auxiliary_unavailable_nous_reason.py
│   │   ├── test_auxiliary_user_default_headers.py
│   │   ├── test_auxiliary_wire_messages.py
│   │   ├── test_azure_identity_adapter.py
│   │   ├── test_backend_identity.py
│   │   ├── test_background_review.py
│   │   ├── test_background_review_cache_parity.py
│   │   ├── test_background_review_cost_controls.py
│   │   ├── test_background_review_input_budget.py
│   │   ├── test_background_review_list_shapes.py
│   │   ├── test_background_review_memory_scope.py
│   │   ├── test_background_review_routed_effort.py
│   │   ├── test_background_review_summary.py
│   │   ├── test_background_review_tool_call_guard.py
│   │   ├── test_background_review_toolset_restriction.py
│   │   ├── test_background_review_usage.py
│   │   ├── test_battery.py
│   │   ├── test_bedrock_1m_context.py
│   │   ├── test_bedrock_adapter.py
│   │   ├── test_bedrock_context_cache.py
│   │   ├── test_bedrock_empty_text_blocks.py
│   │   ├── test_bedrock_guardrail_claude_route.py
│   │   ├── test_bedrock_integration.py
│   │   ├── test_bedrock_interrupt_post_worker.py
│   │   ├── test_bedrock_stream_completion.py
│   │   ├── test_bedrock_transport_replay.py
│   │   ├── test_billing_links.py
│   │   ├── test_billing_unverified_carrythrough.py
│   │   ├── test_billing_usage.py
│   │   ├── test_billing_view.py
│   │   ├── test_bitwarden_secrets.py
│   │   ├── test_bot_chat_toolset_refresh.py
│   │   ├── test_bot_profile_prompt_isolation.py
│   │   ├── test_bounded_response.py
│   │   ├── test_budget_reasoning_details_exclusion.py
│   │   ├── test_builtin_memory_disabled_surface.py
│   │   ├── test_cache_disabled_on_stubs.py
│   │   ├── test_callable_api_key.py
│   │   ├── test_canon_args_memo_parity.py
│   │   ├── test_capability_probe_credentials.py
│   │   ├── test_cascading_interrupt.py
│   │   ├── test_chat_completion_helpers_provider_sort.py
│   │   ├── test_chat_sdk_transform_bypass.py
│   │   ├── test_cjk_token_estimation.py
│   │   ├── test_claude_code_version_path.py
│   │   ├── test_close_interrupted_tool_sequence.py
│   │   ├── test_codex_app_server_compaction.py
│   │   ├── test_codex_app_server_event_bridge.py
│   │   ├── test_codex_app_server_integration.py
│   │   ├── test_codex_app_server_lifecycle.py
│   │   ├── test_codex_app_server_persist.py
│   │   ├── test_codex_app_server_thread_resume.py
│   │   ├── test_codex_aux_no_progress_timeout.py
│   │   ├── test_codex_aux_timeout_fd_ownership.py
│   │   ├── test_codex_cloudflare_headers.py
│   │   ├── test_codex_echo_ownership.py
│   │   ├── test_codex_first_event_timing.py
│   │   ├── test_codex_gpt55_autoraise_notice.py
│   │   ├── test_codex_happy_eyeballs.py
│   │   ├── test_codex_incomplete_budget_escalation.py
│   │   ├── test_codex_model_entitlement_rotation.py
│   │   ├── test_codex_multimodal_tool_result.py
│   │   ├── test_codex_no_tools_nonetype.py
│   │   ├── test_codex_reasoning_only_streak.py
│   │   ├── test_codex_request_transport_diagnostics.py
│   │   ├── test_codex_responses_adapter.py
│   │   ├── test_codex_responses_settle_pending_tool_calls.py
│   │   ├── test_codex_runtime_history_seed.py
│   │   ├── test_codex_runtime_live_events.py
│   │   ├── test_codex_runtime_prompt_handoff.py
│   │   ├── test_codex_sdk_transform_bypass.py
│   │   ├── test_codex_soft_failure_pool_rotation.py
│   │   ├── test_codex_stream_supersession.py
│   │   ├── test_codex_token_expired_replay_recovery.py
│   │   ├── test_codex_ttfb_watchdog.py
│   │   ├── test_codex_usage_attribution.py
│   │   ├── test_codex_watchdog_reasoning_effort.py
│   │   ├── test_codex_xai_oauth_recovery.py
│   │   ├── test_coding_context.py
│   │   ├── test_command_secret_source.py
│   │   ├── test_command_token_source.py
│   │   ├── test_commit_memory_session_context_engine.py
│   │   ├── test_compaction_anti_thrash.py
│   │   ├── test_compaction_ops_notification_anchor.py
│   │   ├── test_compaction_prompt_rebuild.py
│   │   ├── test_compaction_redaction_boundaries.py
│   │   ├── test_compress_context_progress_timeout.py
│   │   ├── test_compress_focus.py
│   │   ├── test_compress_signal_leak.py
│   │   ├── test_compressed_summary_metadata.py
│   │   ├── test_compression_abort_state_reset.py
│   │   ├── test_compression_adoption_preserves_live_tail.py
│   │   ├── test_compression_anti_thrash_persistence.py
│   │   ├── test_compression_anti_thrash_recovery.py
│   │   ├── test_compression_attempt_lifecycle.py
│   │   ├── test_compression_attempt_ownership.py
│   │   ├── test_compression_attempt_telemetry.py
│   │   ├── test_compression_auto_summary_fallback.py
│   │   ├── test_compression_boundary.py
│   │   ├── test_compression_boundary_hook.py
│   │   ├── test_compression_budget_rearm.py
│   │   ├── test_compression_budget_refund.py
│   │   ├── test_compression_busy_steer_anchor.py
│   │   ├── test_compression_child_source.py
│   │   ├── test_compression_closed_adoption.py
│   │   ├── test_compression_commit_fence_race.py
│   │   ├── test_compression_concurrent_fork.py
│   │   ├── test_compression_config_defaults.py
│   │   ├── test_compression_count_warning.py
│   │   ├── test_compression_fallback_budget.py
│   │   ├── test_compression_feasibility.py
│   │   ├── test_compression_interrupt_protection.py
│   │   ├── test_compression_last_assistant_anchor.py
│   │   ├── test_compression_lock_defer.py
│   │   ├── test_compression_logging_session_context.py
│   │   ├── test_compression_marker.py
│   │   ├── test_compression_max_attempts_config.py
│   │   ├── test_compression_orphan_recovery.py
│   │   ├── test_compression_persistence.py
│   │   ├── test_compression_progress.py
│   │   ├── test_compression_review.py
│   │   ├── test_compression_rotation_state.py
│   │   ├── test_compression_small_ctx_threshold_floor.py
│   │   ├── test_compression_stall_deterministic_fallback.py
│   │   ├── test_compression_stall_fallback.py
│   │   ├── test_compression_stall_interrupt.py
│   │   ├── test_compression_supersession_split.py
│   │   ├── test_compression_terminal_activity_persist.py
│   │   ├── test_compression_timeout_terminal.py
│   │   ├── test_compression_worker_isolation.py
│   │   ├── test_compressor_actionable_tail_anchor.py
│   │   ├── test_compressor_assistant_tail_anchor.py
│   │   ├── test_compressor_fallback_update.py
│   │   ├── test_compressor_historical_media.py
│   │   ├── test_compressor_image_tokens.py
│   │   ├── test_compressor_media_stripping.py
│   │   ├── test_compressor_stale_tool_images.py
│   │   ├── test_compressor_tail_cut_oob_fix.py
│   │   ├── test_compressor_tail_cut_tool_pair_floor.py
│   │   ├── test_compressor_tool_call_budget.py
│   │   ├── test_compressor_truncated_summary_guard.py
│   │   ├── test_compressor_zero_user_guard.py
│   │   ├── test_concurrent_interrupt.py
│   │   ├── test_content_policy_blocked.py
│   │   ├── test_content_policy_refusal_stop_details.py
│   │   ├── test_context_breakdown.py
│   │   ├── test_context_compressor.py
│   │   ├── test_context_compressor_cross_session_guard.py
│   │   ├── test_context_compressor_custom_providers.py
│   │   ├── test_context_compressor_reasoning_fallback.py
│   │   ├── test_context_compressor_session_end_clears_state.py
│   │   ├── test_context_compressor_structural_backoff.py
│   │   ├── test_context_compressor_summary_continuity.py
│   │   ├── test_context_compressor_summary_hook_compat.py
│   │   ├── test_context_compressor_task_heading.py
│   │   ├── test_context_compressor_temporal_anchoring.py
│   │   ├── test_context_compressor_zero_user_provenance.py
│   │   ├── test_context_display_provenance.py
│   │   ├── test_context_engine.py
│   │   ├── test_context_engine_host_contract.py
│   │   ├── test_context_engine_message_uid.py
│   │   ├── test_context_engine_on_turn_complete_usage.py
│   │   ├── test_context_engine_select_context.py
│   │   ├── test_context_estimator_multimodal.py
│   │   ├── test_context_file_sources.py
│   │   ├── test_context_pin.py
│   │   ├── test_context_references.py
│   │   ├── test_context_refs_concurrent.py
│   │   ├── test_context_route_mismatch.py
│   │   ├── test_context_token_tracking.py
│   │   ├── test_continuation_ceiling_wedge.py
│   │   ├── test_continuation_repetition_guard.py
│   │   ├── test_conversation_compression_manual.py
│   │   ├── test_conversation_fallback_state.py
│   │   ├── test_conversation_loop_interpreter_shutdown.py
│   │   ├── test_copilot_acp_client.py
│   │   ├── test_copilot_acp_deprecation.py
│   │   ├── test_copilot_initiator.py
│   │   ├── test_copilot_native_vision_headers.py
│   │   ├── test_corruption_recovery_guidance.py
│   │   ├── test_create_openai_client_disables_sdk_retries.py
│   │   ├── test_create_openai_client_kwargs_isolation.py
│   │   ├── test_create_openai_client_proxy_env.py
│   │   ├── test_create_openai_client_reuse.py
│   │   ├── test_create_openai_client_ssl_verify.py
│   │   ├── test_credential_pool.py
│   │   ├── test_credential_pool_anthropic_refresh_race.py
│   │   ├── test_credential_pool_auto_detect.py
│   │   ├── test_credential_pool_codex_singleton_isolation.py
│   │   ├── test_credential_pool_deferred_refresh.py
│   │   ├── test_credential_pool_interrupt.py
│   │   ├── test_credential_pool_key_rotation.py
│   │   ├── test_credential_pool_lease_refresh_reselect.py
│   │   ├── test_credential_pool_no_entries_log_throttle.py
│   │   ├── test_credential_pool_nous_refresh_stampede.py
│   │   ├── test_credential_pool_oat_authtype.py
│   │   ├── test_credential_pool_oauth_writethrough.py
│   │   ├── test_credential_pool_operations.py
│   │   ├── test_credential_pool_plugin_seam.py
│   │   ├── test_credential_pool_profile_oauth_fork.py
│   │   ├── test_credential_pool_provider_boundary.py
│   │   ├── test_credential_pool_refresh_sweep_spacing.py
│   │   ├── test_credential_pool_routing.py
│   │   ├── test_credential_pool_seed_existing_env_sources.py
│   │   ├── test_credential_pool_sole_cooldown.py
│   │   ├── test_credential_pool_sole_rotate_recovery.py
│   │   ├── test_credential_pool_terminal_refresh_visibility.py
│   │   ├── test_credential_pool_unmatched_rotation_bound.py
│   │   ├── test_credential_rotation_route_settings.py
│   │   ├── test_credit_404_fallback.py
│   │   ├── test_credits_cold_start.py
│   │   ├── test_credits_notices_toggle.py
│   │   ├── test_credits_policy.py
│   │   ├── test_credits_tracker.py
│   │   ├── test_credits_view.py
│   │   ├── test_cron_inflight_prompt_reappend.py
│   │   ├── test_cron_inline_api_call.py
│   │   ├── test_cross_process_turn_lease.py
│   │   ├── test_crossloop_client_cache.py
│   │   ├── test_ctx_halving_fix.py
│   │   ├── test_curator.py
│   │   ├── test_curator_activity.py
│   │   ├── test_curator_backup.py
│   │   ├── test_curator_classification.py
│   │   ├── test_curator_reports.py
│   │   ├── test_curator_rollback_staging.py
│   │   ├── test_curator_run_hygiene.py
│   │   ├── test_cursor_optimizations_parity.py
│   │   ├── test_custom_pool_mismatch_guard.py
│   │   ├── test_custom_provider_ca_probes.py
│   │   ├── test_custom_provider_extra_body.py
│   │   ├── test_custom_provider_extra_body_matching.py
│   │   ├── test_custom_provider_extra_headers_client.py
│   │   ├── test_custom_providers_vision.py
│   │   ├── test_deadline.py
│   │   ├── test_deadline_fork_race.py
│   │   ├── test_declared_conversation_scope.py
│   │   ├── test_deepseek_anthropic_thinking.py
│   │   ├── test_deepseek_reasoning_content_echo.py
│   │   ├── test_degenerate_final_recovery.py
│   │   ├── test_detached_fork_lifecycle_hooks.py
│   │   ├── test_dict_tool_call_args.py
│   │   ├── test_direct_contexts_stream_inline.py
│   │   ├── test_direct_provider_url_detection.py
│   │   ├── test_display.py
│   │   ├── test_display_emoji.py
│   │   ├── test_display_todo_progress.py
│   │   ├── test_display_tool_failure.py
│   │   ├── test_dropped_tool_call_recovery.py
│   │   ├── test_empty_response_fallback_refund.py
│   │   ├── test_empty_response_guard.py
│   │   ├── test_empty_response_recovery_persistence.py
│   │   ├── test_empty_terminal_reasoning_surface.py
│   │   ├── test_empty_tool_name_loop_dampening.py
│   │   ├── test_endpoint_blackhole.py
│   │   ├── test_engine_preflight_wire.py
│   │   ├── test_entitlement_fail_closed.py
│   │   ├── test_env_credential_turn_refresh.py
│   │   ├── test_env_loader_applied_homes.py
│   │   ├── test_env_loader_reload_restore.py
│   │   ├── test_env_loader_secret_sources.py
│   │   ├── test_error_classifier.py
│   │   ├── test_error_classifier_upstream_blocked.py
│   │   ├── test_error_surface.py
│   │   ├── test_estimator_parity.py
│   │   ├── test_exit_cleanup_interrupt.py
│   │   ├── test_export_current_turn_boundary.py
│   │   ├── test_external_process_provider_init.py
│   │   ├── test_external_skills.py
│   │   ├── test_external_skills_dirs_cache.py
│   │   ├── test_failed_turn_chat_copy.py
│   │   ├── test_failed_turn_site_codes.py
│   │   ├── test_failover_identity.py
│   │   ├── test_fallback_429_after_timeout.py
│   │   ├── test_fallback_api_mode_preservation.py
│   │   ├── test_fallback_credential_isolation.py
│   │   ├── test_fallback_dynamic_credential.py
│   │   ├── test_fallback_entry_base_url.py
│   │   ├── test_fallback_exhaustion_cooldown.py
│   │   ├── test_fallback_reasoning_override.py
│   │   ├── test_fallback_restore_codex_early_reopen.py
│   │   ├── test_fast_compression_lane.py
│   │   ├── test_fast_mode_auto.py
│   │   ├── test_file_mutation_verifier.py
│   │   ├── test_file_safety.py
│   │   ├── test_file_safety_container_mirror.py
│   │   ├── test_file_safety_credentials.py
│   │   ├── test_file_safety_cross_profile.py
│   │   ├── test_file_safety_sandbox_mirror.py
│   │   ├── test_file_safety_session_state.py
│   │   ├── test_file_safety_write_credentials.py
│   │   ├── test_first_chunk_at_hook.py
│   │   ├── test_flush_diverts_on_corrupt_state_db.py
│   │   ├── test_future_timeout_worker_death.py
│   │   ├── test_gateway_turn_sidecar.py
│   │   ├── test_gemini_alias_native_route.py
│   │   ├── test_gemini_fast_fallback.py
│   │   ├── test_gemini_free_tier_gate.py
│   │   ├── test_gemini_key_surface_guidance.py
│   │   ├── test_gemini_native_adapter.py
│   │   ├── test_gemini_native_reservation.py
│   │   ├── test_gemini_schema.py
│   │   ├── test_gemini_standard_key_guidance.py
│   │   ├── test_gemini_thinking_config.py
│   │   ├── test_gemini_type_arrays.py
│   │   ├── test_generated_media_durable.py
│   │   ├── test_ghost_skill_pruning.py
│   │   ├── test_glm_context_window_resolution.py
│   │   ├── test_grid_sweep_cli_tui_stream_diagnostics.py
│   │   ├── test_hermetic_side_effect_guards.py
│   │   ├── test_hygiene_timeout_cooldown_isolation.py
│   │   ├── test_i18n.py
│   │   ├── test_i18n_languages.py
│   │   ├── test_i18n_layers.py
│   │   ├── test_i18n_tui_packs.py
│   │   ├── test_identity_flush.py
│   │   ├── test_idle_compaction.py
│   │   ├── test_idle_compaction_lock_and_guards.py
│   │   ├── test_image_corrupt_recovery.py
│   │   ├── test_image_eviction_policy.py
│   │   ├── test_image_gen_registry.py
│   │   ├── test_image_generate_parallel.py
│   │   ├── test_image_rejection_fallback.py
│   │   ├── test_image_routing.py
│   │   ├── test_image_shrink_recovery.py
│   │   ├── test_image_token_cost.py
│   │   ├── test_in_place_commit_rollback.py
│   │   ├── test_in_place_compaction.py
│   │   ├── test_in_place_persist_marker.py
│   │   ├── test_in_place_preflight_rewind.py
│   │   ├── test_infinite_compaction_loop.py
│   │   ├── test_init_exhausted_pool_billing_error.py
│   │   ├── test_init_fallback_on_exhausted_pool.py
│   │   ├── test_init_fallback_refusal_warning.py
│   │   ├── test_injected_param_strip_retry_registry.py
│   │   ├── test_inline_edit_persistence.py
│   │   ├── test_inline_session_search_profile.py
│   │   ├── test_inline_tool_executors_memory_args.py
│   │   ├── test_insights.py
│   │   ├── test_intent_ack_continuation.py
│   │   ├── test_interpreter_shutdown_turn_exit.py
│   │   ├── test_interrupt_compat.py
│   │   ├── test_interrupt_issuer_attribution.py
│   │   ├── test_interrupt_propagation.py
│   │   ├── test_invalid_context_length_warning.py
│   │   ├── test_iron_proxy.py
│   │   ├── test_iron_proxy_e2e.py
│   │   ├── test_iteration_budget_race.py
│   │   ├── test_iteration_budget_warning.py
│   │   ├── test_iteration_summary_reasoning_details.py
│   │   ├── test_jiter_preload.py
│   │   ├── test_kanban_budget_checkpoint.py
│   │   ├── test_kanban_stop.py
│   │   ├── test_kanban_turn_recovery.py
│   │   ├── test_kimi_coding_anthropic_thinking.py
│   │   ├── test_last_total_tokens.py
│   │   ├── test_lean_single_aux_call.py
│   │   ├── test_learn_prompt.py
│   │   ├── test_learning_graph.py
│   │   ├── test_learning_graph_render.py
│   │   ├── test_learning_mutations.py
│   │   ├── test_legacy_cli.py
│   │   ├── test_length_continuation_thinking_exhaustion.py
│   │   ├── test_length_continuation_window_headroom.py
│   │   ├── test_litellm_tool_part_cache_markers.py
│   │   ├── test_live_db_preview_locks.py
│   │   ├── test_llamacpp_alias_managed_endpoint.py
│   │   ├── test_lmstudio_load_mode.py
│   │   ├── test_lmstudio_reasoning.py
│   │   ├── test_load_time_durability_stamp.py
│   │   ├── test_local_probe_disk_cache.py
│   │   ├── test_local_stream_timeout.py
│   │   ├── test_local_tool_batches.py
│   │   ├── test_lock_fallback_base_semantics.py
│   │   ├── test_malformed_tool_args_no_fallback.py
│   │   ├── test_malformed_tool_arguments.py
│   │   ├── test_manual_compression_feedback.py
│   │   ├── test_manual_compression_refusal_feedback.py
│   │   ├── test_markdown_tables.py
│   │   ├── test_materialize_data_url_cleanup.py
│   │   ├── test_max_iteration_handoff.py
│   │   ├── test_memory_agent_context.py
│   │   ├── test_memory_async_sync.py
│   │   ├── test_memory_boundary_commit.py
│   │   ├── test_memory_context_dedupe.py
│   │   ├── test_memory_migration_notifications.py
│   │   ├── test_memory_provider.py
│   │   ├── test_memory_provider_init.py
│   │   ├── test_memory_provider_unavailable_warning.py
│   │   ├── test_memory_recall_indicator.py
│   │   ├── test_memory_session_switch.py
│   │   ├── test_memory_skill_scaffolding.py
│   │   ├── test_memory_sync_interrupted.py
│   │   ├── test_memory_user_id.py
│   │   ├── test_memory_write_bridge.py
│   │   ├── test_merged_user_override.py
│   │   ├── test_message_content.py
│   │   ├── test_message_metadata.py
│   │   ├── test_message_reactions.py
│   │   ├── test_message_sanitization_policy.py
│   │   ├── test_message_sequence_repair.py
│   │   ├── test_meta_agent_init.py
│   │   ├── test_meta_usage_cache_reporting.py
│   │   ├── test_micro_compaction.py
│   │   ├── test_mid_turn_compaction_turn_boundary.py
│   │   ├── test_minimax_auxiliary_url.py
│   │   ├── test_minimax_provider.py
│   │   ├── test_missing_provider_credentials_hint.py
│   │   ├── test_moa_aggregator_cache_control.py
│   │   ├── test_moa_aggregator_cost_slot.py
│   │   ├── test_moa_aggregator_prefix_stability.py
│   │   ├── test_moa_alternation_recovery.py
│   │   ├── test_moa_cold_start_cache.py
│   │   ├── test_moa_context_max_tokens.py
│   │   ├── test_moa_fanout_cadence.py
│   │   ├── test_moa_fanout_liveness.py
│   │   ├── test_moa_loop_mode.py
│   │   ├── test_moa_observability_bridge.py
│   │   ├── test_moa_prepared_request_client_swap.py
│   │   ├── test_moa_prepared_request_leak.py
│   │   ├── test_moa_privacy_filter.py
│   │   ├── test_moa_progress.py
│   │   ├── test_moa_quiet_reference_output.py
│   │   ├── test_moa_reasoning_effort.py
│   │   ├── test_moa_slot_api_mode.py
│   │   ├── test_moa_slot_max_tokens.py
│   │   ├── test_moa_stale_guidance_note.py
│   │   ├── test_moa_streaming.py
│   │   ├── test_moa_switch_api_mode.py
│   │   ├── test_moa_trace_streamed_capture.py
│   │   ├── test_model_extra_type_guard.py
│   │   ├── test_model_metadata.py
│   │   ├── test_model_metadata_http.py
│   │   ├── test_model_metadata_local_ctx.py
│   │   ├── test_model_streaming_config.py
│   │   ├── test_models_dev.py
│   │   ├── test_models_dev_provider_capabilities.py
│   │   ├── test_moonshot_schema.py
│   │   ├── test_multimodal_interim.py
│   │   ├── test_multimodal_tool_content_recovery.py
│   │   ├── test_multimodal_tool_result_spill.py
│   │   ├── test_multiplex_base_url_scope.py
│   │   ├── test_multiplex_cloud_credential_clients.py
│   │   ├── test_native_compaction.py
│   │   ├── test_native_compaction_nontext_retention.py
│   │   ├── test_native_compaction_summary_retention.py
│   │   ├── test_native_compaction_switch_capabilities.py
│   │   ├── test_native_preflight_estimate.py
│   │   ├── test_non_chat_primary_restore.py
│   │   ├── test_non_stream_stale_timeout.py
│   │   ├── test_none_deref_guards.py
│   │   ├── test_nonretryable_error_html_summary.py
│   │   ├── test_nonretryable_result_carries_verdict.py
│   │   ├── test_nonstream_wait_notice.py
│   │   ├── test_notice_spine.py
│   │   ├── test_notification_persistence.py
│   │   ├── test_nous_credits_gauge.py
│   │   ├── test_nous_credits_snapshot.py
│   │   ├── test_nous_fallback_unavailable.py
│   │   ├── test_nous_key_pre_expiry_adoption.py
│   │   ├── test_nous_portal_anthropic_wire.py
│   │   ├── test_nous_rate_guard.py
│   │   ├── test_nous_usage_profile_context.py
│   │   ├── test_nous_welcome_client_contract.py
│   │   ├── test_nous_wire_auto.py
│   │   ├── test_nt_namespace_guard.py
│   │   ├── test_ollama_num_ctx.py
│   │   ├── test_onboarding.py
│   │   ├── test_onepassword_secrets.py
│   │   ├── test_oneshot.py
│   │   ├── test_oneshot_footprint.py
│   │   ├── test_openai_client_lifecycle.py
│   │   ├── test_openai_ultrafast.py
│   │   ├── test_opencode_session_affinity.py
│   │   ├── test_openrouter_response_cache.py
│   │   ├── test_openrouter_silent_default_purge.py
│   │   ├── test_org_skill_namespace.py
│   │   ├── test_outbound_stale_vision.py
│   │   ├── test_outbound_webhooks.py
│   │   ├── test_outer_error_retry_bound.py
│   │   ├── test_output_cap_parsing.py
│   │   ├── test_over_window_compression_fail_closed.py
│   │   ├── test_overflow_overhead_aware_tokens.py
│   │   ├── test_overflow_partial_terminal.py
│   │   ├── test_owned_process_cleanup.py
│   │   ├── test_partial_stream_continuation_prompt.py
│   │   ├── test_partial_stream_finish_reason.py
│   │   ├── test_per_model_compression_threshold.py
│   │   ├── test_per_model_provider_routing.py
│   │   ├── test_per_model_threshold_init_ordering.py
│   │   ├── test_percentage_clamp.py
│   │   ├── test_periodic_scheduler.py
│   │   ├── test_periodic_scheduler_context.py
│   │   ├── test_pet_engine.py
│   │   ├── test_phantom_tool_references.py
│   │   ├── test_plan_prompt.py
│   │   ├── test_platform_hint_cron_delivery.py
│   │   ├── test_platform_hint_desktop.py
│   │   ├── test_platform_hint_overrides.py
│   │   ├── test_plugin_context_engine_clone.py
│   │   ├── test_plugin_context_engine_init.py
│   │   ├── test_plugin_context_references.py
│   │   ├── test_plugin_llm.py
│   │   ├── test_plugin_llm_task_routing.py
│   │   ├── test_plugin_prompt_sections.py
│   │   ├── test_plugin_stream_hooks.py
│   │   ├── test_pool_revert_after_cooldown.py
│   │   ├── test_pool_rotation_endpoint_veto.py
│   │   ├── test_portal_tags.py
│   │   ├── test_post_compression_trim.py
│   │   ├── test_post_tool_compression_attempt_cap.py
│   │   ├── test_pre_compress_checkpoint_contract.py
│   │   ├── test_pre_compress_memory_context.py
│   │   ├── test_pre_compress_memory_context_handoff.py
│   │   ├── test_preflight_compression_cap_e2e.py
│   │   ├── test_preflight_compression_gate.py
│   │   ├── test_preflight_compression_timeout_fail_closed.py
│   │   ├── test_preflight_lock_defer.py
│   │   ├── test_preflight_timeout_typed_result.py
│   │   ├── test_primary_runtime_restore.py
│   │   ├── test_private_credential_writers.py
│   │   ├── test_proactive_prune_config.py
│   │   ├── test_proactive_prune_loop_wiring.py
│   │   ├── test_proactive_prune_rearm_threshold.py
│   │   ├── test_proactive_prune_restart_safety.py
│   │   ├── test_proactive_tool_result_pruning.py
│   │   ├── test_probe_cache_followups.py
│   │   ├── test_profile_home_override_precedence.py
│   │   ├── test_project_skills.py
│   │   ├── test_prompt_builder.py
│   │   ├── test_prompt_cache_boundary.py
│   │   ├── test_prompt_cache_scope.py
│   │   ├── test_prompt_cache_ttl_auto.py
│   │   ├── test_prompt_cache_ttl_propagation.py
│   │   ├── test_prompt_caching.py
│   │   ├── test_protected_tail_pressure.py
│   │   ├── test_provider_attribution_headers.py
│   │   ├── test_provider_client_cancel.py
│   │   ├── test_provider_client_seam.py
│   │   ├── test_provider_fallback.py
│   │   ├── test_provider_history_parity.py
│   │   ├── test_provider_id_mint_normalization.py
│   │   ├── test_provider_media.py
│   │   ├── test_provider_parity.py
│   │   ├── test_provider_profile_recovery_seam.py
│   │   ├── test_provider_projection.py
│   │   ├── test_provider_reset_cooldown.py
│   │   ├── test_provider_scope_keys.py
│   │   ├── test_proxy_and_url_validation.py
│   │   ├── test_proxy_bypass_shared.py
│   │   ├── test_pydantic_dump_warning_leak.py
│   │   ├── test_rate_limit_reset_hint.py
│   │   ├── test_rate_limit_tracker.py
│   │   ├── test_reactions.py
│   │   ├── test_read_dedup_rewrite_boundaries.py
│   │   ├── test_reasoning_disable_recovery.py
│   │   ├── test_reasoning_echo_resolver_e2e.py
│   │   ├── test_reasoning_effort_labels.py
│   │   ├── test_reasoning_effort_module.py
│   │   ├── test_reasoning_effort_wire_translation.py
│   │   ├── test_reasoning_only_stop_persistence.py
│   │   ├── test_reasoning_shape_boundaries.py
│   │   ├── test_reasoning_stale_timeout_floor.py
│   │   ├── test_reasoning_summaries.py
│   │   ├── test_recovery_diagnostic_producers.py
│   │   ├── test_redact.py
│   │   ├── test_redaction_registry.py
│   │   ├── test_reference_handoff_active_turn.py
│   │   ├── test_refine_focus.py
│   │   ├── test_refine_snapshot_isolation.py
│   │   ├── test_relay_atof_cwd.py
│   │   ├── test_relay_cwd.py
│   │   ├── test_relay_llm.py
│   │   ├── test_relay_nested_execution.py
│   │   ├── test_relay_runtime_bounded_scope_ops.py
│   │   ├── test_relay_runtime_plugins.py
│   │   ├── test_relay_scope_pop_metadata.py
│   │   ├── test_relay_session_segments.py
│   │   ├── test_relay_tools.py
│   │   ├── test_remote_fetch_ssrf_guard.py
│   │   ├── test_repair_reanchors_current_turn_user_idx.py
│   │   ├── test_repair_tool_call_arguments.py
│   │   ├── test_repair_tool_call_name.py
│   │   ├── test_repeated_dropped_tool_args.py
│   │   ├── test_repetition_guard.py
│   │   ├── test_replay_budget_accounting.py
│   │   ├── test_replay_cleanup.py
│   │   ├── test_request_client_reuse.py
│   │   ├── test_request_client_reuse_abort_races.py
│   │   ├── test_reset_aware_primary_restore.py
│   │   ├── test_responses_empty_tool_replay.py
│   │   ├── test_responses_watchdog_accommodations.py
│   │   ├── test_restore_primary_pool_reselect.py
│   │   ├── test_resume_stale_active_task.py
│   │   ├── test_retry_delay_parsers_shared.py
│   │   ├── test_retry_exhaustion_partial_retention.py
│   │   ├── test_retry_status_buffer.py
│   │   ├── test_retry_utils.py
│   │   ├── test_review_engine.py
│   │   ├── test_review_fork_cache_scope.py
│   │   ├── test_review_idle_queue.py
│   │   ├── test_rotation_flush_persisted_boundary.py
│   │   ├── test_router_timeout_shim.py
│   │   ├── test_run_agent.py
│   │   ├── test_run_agent_codex_responses.py
│   │   ├── test_run_agent_multimodal_prologue.py
│   │   ├── test_run_budget.py
│   │   ├── test_runtime_cwd.py
│   │   ├── test_runtime_self_protection.py
│   │   ├── test_salvage_grown_transcript.py
│   │   ├── test_sanitiser_escalation.py
│   │   ├── test_save_url_image.py
│   │   ├── test_secret_scope.py
│   │   ├── test_secret_scope_env_cache.py
│   │   ├── test_secret_scope_pinned_launch_home.py
│   │   ├── test_secret_scope_tier1_migration.py
│   │   ├── test_secret_scope_user_message.py
│   │   ├── test_send_path_history_isolation.py
│   │   ├── test_sequential_deadline_delegate_exempt.py
│   │   ├── test_sequential_tool_interrupt.py
│   │   ├── test_sequential_tool_timeout.py
│   │   ├── test_served_model.py
│   │   ├── test_serves_routed_profile_pin.py
│   │   ├── test_session_activity.py
│   │   ├── test_session_activity_persist.py
│   │   ├── test_session_affinity_header.py
│   │   ├── test_session_id_env.py
│   │   ├── test_session_meta_filtering.py
│   │   ├── test_session_reset_fix.py
│   │   ├── test_session_rotation_flush_cold_resume.py
│   │   ├── test_session_row_under_live_agent_persist.py
│   │   ├── test_session_snapshot_removal.py
│   │   ├── test_session_source.py
│   │   ├── test_set_runtime_main_custom_provider.py
│   │   ├── test_setup_logging_profile_scope.py
│   │   ├── test_shared_client_fd_corruption.py
│   │   ├── test_shared_http_transport.py
│   │   ├── test_shell_hooks.py
│   │   ├── test_shell_hooks_consent.py
│   │   ├── test_shell_hooks_tree_kill.py
│   │   ├── test_side_question.py
│   │   ├── test_skill_app_snapshot.py
│   │   ├── test_skill_applied_notifications.py
│   │   ├── test_skill_bundles.py
│   │   ├── test_skill_cache_thrash.py
│   │   ├── test_skill_commands.py
│   │   ├── test_skill_commands_reload.py
│   │   ├── test_skill_inline_bash_windows.py
│   │   ├── test_skill_inline_shell_output.py
│   │   ├── test_skill_invocation_description.py
│   │   ├── test_skill_session_platform_gate.py
│   │   ├── test_skill_todo_retention_parity.py
│   │   ├── test_skill_utils.py
│   │   ├── test_skills_auto_load.py
│   │   ├── test_skills_guidance_content_filter.py
│   │   ├── test_skip_background_review.py
│   │   ├── test_skip_memory_store.py
│   │   ├── test_soul_legacy_bot_protocol.py
│   │   ├── test_soul_md_profile_isolation.py
│   │   ├── test_split_turn_compaction.py
│   │   ├── test_ssl_transport_contracts.py
│   │   ├── test_ssl_verify.py
│   │   ├── test_stale_replay_prune.py
│   │   ├── test_stall_guards.py
│   │   ├── test_start_order_gate.py
│   │   ├── test_steer.py
│   │   ├── test_steer_compaction_persistence.py
│   │   ├── test_stream_chunk_byte_estimate.py
│   │   ├── test_stream_drop_logging.py
│   │   ├── test_stream_interrupt_abort_socket.py
│   │   ├── test_stream_interrupt_retry.py
│   │   ├── test_stream_reasoning_details.py
│   │   ├── test_stream_retry_backoff.py
│   │   ├── test_stream_retry_route_switch.py
│   │   ├── test_stream_runaway_repetition.py
│   │   ├── test_stream_serving_provider.py
│   │   ├── test_stream_single_writer.py
│   │   ├── test_stream_single_writer_guard.py
│   │   ├── test_stream_stale_breaker_reset.py
│   │   ├── test_stream_stale_circuit_breaker.py
│   │   ├── test_stream_stale_kill_unwedge.py
│   │   ├── test_stream_unmask_5xx.py
│   │   ├── test_stream_wait_notice.py
│   │   ├── test_streamed_reasoning_details.py
│   │   ├── test_streamed_text_accumulation.py
│   │   ├── test_streaming.py
│   │   ├── test_streaming_context_scrubber.py
│   │   ├── test_streaming_tool_call_repair.py
│   │   ├── test_strict_api_validation.py
│   │   ├── test_strip_reasoning_tags_cli.py
│   │   ├── test_structured_output_rejection_retry.py
│   │   ├── test_studio_bridge_affinity.py
│   │   ├── test_subagent_lifecycle.py
│   │   ├── test_subagent_progress.py
│   │   ├── test_subagent_stop_hook.py
│   │   ├── test_subdirectory_hints.py
│   │   ├── test_subdirectory_hints_tilde.py
│   │   ├── test_subprocess_env_guard.py
│   │   ├── test_subscription_view.py
│   │   ├── test_summarize_api_error.py
│   │   ├── test_summarize_tool_result_type_safety.py
│   │   ├── test_summary_prefix_semantics.py
│   │   ├── test_summary_prefix_tool_use.py
│   │   ├── test_summary_role_template_alternation.py
│   │   ├── test_surrogate_chokepoints.py
│   │   ├── test_switch_model_bedrock_sigv4.py
│   │   ├── test_switch_model_context.py
│   │   ├── test_switch_model_fallback_prune.py
│   │   ├── test_switch_model_pool_reload.py
│   │   ├── test_switch_model_reapplies_config_context_pin.py
│   │   ├── test_switch_model_reapplies_headers.py
│   │   ├── test_switch_model_reasoning_override.py
│   │   ├── test_switch_model_request_overrides.py
│   │   ├── test_switch_model_rollback.py
│   │   ├── test_switch_model_stale_base_url.py
│   │   ├── test_synthetic_turn_display_kind.py
│   │   ├── test_system_prompt.py
│   │   ├── test_system_prompt_restore.py
│   │   ├── test_system_prompt_switch_invalidation.py
│   │   ├── test_terminal_approval_batch.py
│   │   ├── test_terminal_env_registry.py
│   │   ├── test_text_turn_incremental_persistence.py
│   │   ├── test_think_scrubber.py
│   │   ├── test_thinking_only_sanitizer.py
│   │   ├── test_thinking_prefill_trailing_turn.py
│   │   ├── test_thinking_timeout_guidance.py
│   │   ├── test_thread_scoped_output.py
│   │   ├── test_title_generator.py
│   │   ├── test_title_input.py
│   │   ├── test_tls_fd_recycle_corruption.py
│   │   ├── test_token_estimator_shared.py
│   │   ├── test_token_guard_session_source.py
│   │   ├── test_token_persistence_non_cli.py
│   │   ├── test_tool_activity_heartbeat.py
│   │   ├── test_tool_arg_coercion.py
│   │   ├── test_tool_batch_segmentation.py
│   │   ├── test_tool_call_arg_no_redaction.py
│   │   ├── test_tool_call_args_sanitizer.py
│   │   ├── test_tool_call_guardrail_runtime.py
│   │   ├── test_tool_call_incremental_persistence.py
│   │   ├── test_tool_dispatch_helpers.py
│   │   ├── test_tool_executor_checkpoint_paths.py
│   │   ├── test_tool_guardrails.py
│   │   ├── test_tool_name_db_persistence.py
│   │   ├── test_tool_result_classification.py
│   │   ├── test_tool_result_memory_trim.py
│   │   ├── test_trace_upload.py
│   │   ├── test_trajectory_file_locking.py
│   │   ├── test_transcript_decoration_idempotence.py
│   │   ├── test_transcription_registry.py
│   │   ├── test_transform_llm_output_persistence.py
│   │   ├── test_treekill_consolidation.py
│   │   ├── test_truncated_tool_call_boost.py
│   │   ├── test_tts_registry.py
│   │   ├── test_turn_api_call_interrupt.py
│   │   ├── test_turn_api_error_stream_parse.py
│   │   ├── test_turn_author.py
│   │   ├── test_turn_base_display_anchor.py
│   │   ├── test_turn_completion_explainer.py
│   │   ├── test_turn_context.py
│   │   ├── test_turn_context_compaction.py
│   │   ├── test_turn_context_overflow_warning.py
│   │   ├── test_turn_facade_lease.py
│   │   ├── test_turn_finalizer_cleanup_guard.py
│   │   ├── test_turn_finalizer_final_response_persistence.py
│   │   ├── test_turn_finalizer_interrupt_alternation.py
│   │   ├── test_turn_finalizer_iteration_limit_exit.py
│   │   ├── test_turn_iteration_prep.py
│   │   ├── test_turn_liveness.py
│   │   ├── test_turn_liveness_watchdog.py
│   │   ├── test_turn_overlap_tripwire.py
│   │   ├── test_turn_recovery_autorecover.py
│   │   ├── test_turn_retry_state.py
│   │   ├── test_turn_summary.py
│   │   ├── test_turn_usage_log_line.py
│   │   ├── test_uncompressed_context_guardrail.py
│   │   ├── test_unicode_ascii_codec.py
│   │   ├── test_unset_reasoning_effort_default.py
│   │   ├── test_unsupported_parameter_retry.py
│   │   ├── test_unsupported_temperature_retry.py
│   │   ├── test_usage_anchor.py
│   │   ├── test_usage_pricing.py
│   │   ├── test_vault_backends.py
│   │   ├── test_vault_store.py
│   │   ├── test_verification_continuation_budget.py
│   │   ├── test_verification_evidence.py
│   │   ├── test_verification_evidence_disabled.py
│   │   ├── test_verification_evidence_fd_leak.py
│   │   ├── test_verification_stop.py
│   │   ├── test_verification_stop_caching.py
│   │   ├── test_verify_hooks.py
│   │   ├── test_vertex_adapter.py
│   │   ├── test_video_gen_registry.py
│   │   ├── test_vision_aware_preprocessing.py
│   │   ├── test_vision_resolved_args.py
│   │   ├── test_vision_routing.py
│   │   ├── test_vision_tool_messages.py
│   │   ├── test_wait_notice_cadence.py
│   │   ├── test_wait_state_visibility.py
│   │   ├── test_warning_presentation.py
│   │   ├── test_welcome_error_identity.py
│   │   ├── test_welcome_tier_recovery.py
│   │   └── test_would_grow_refusal_runway.py
│   ├── ci/   # 23 files
│   │   ├── desktop_release_roles.py
│   │   ├── test_assemble_review_comment.py
│   │   ├── test_channel_build_publication.py
│   │   ├── test_check_os_marker_fakes.py
│   │   ├── test_classify_changes.py
│   │   ├── test_commit_build_staging.py
│   │   ├── test_desktop_bundle_smoke.py
│   │   ├── test_desktop_release_commit_admission.py
│   │   ├── test_desktop_release_tag_admission.py
│   │   ├── test_desktop_store_eligibility.py
│   │   ├── test_e2e_screenshot_status.py
│   │   ├── test_list_os_marked_tests.py
│   │   ├── test_live_comment.py
│   │   ├── test_lockfile_diff.py
│   │   ├── test_plugin_catalog_ci_confinement.py
│   │   ├── test_plugin_validate_action.py
│   │   ├── test_protected_canary_publication.py
│   │   ├── test_required_results.py
│   │   ├── test_stable_release_graph.py
│   │   ├── test_tag_builds_summary.py
│   │   ├── test_termux_input_archive.py
│   │   ├── test_timings_report.py
│   │   └── test_workflow_job_graph.py
│   ├── compat/   # 4 files
│   │   ├── README.md
│   │   ├── old_updater_dependencies.py
│   │   ├── old_updater_support.py
│   │   └── old_updater_surface.json
│   ├── computer_use/   # 12 files
│   │   ├── driver_fixture.py
│   │   ├── live_cua_0_9_smoke.py
│   │   ├── test_cua_atexit_teardown.py
│   │   ├── test_cua_no_overlay.py
│   │   ├── test_cua_perf_knobs.py
│   │   ├── test_cua_pm_selection.py
│   │   ├── test_cua_spawn_env_sanitization.py
│   │   ├── test_cua_telemetry.py
│   │   ├── test_cua_wayland_env.py
│   │   ├── test_cua_wsl_manifest_path.py
│   │   ├── test_doctor.py
│   │   └── test_permissions_resolution.py
│   ├── conformance/   # 14 files, 2 dirs
│   │   ├── persistence/   # 7 files
│   │   │   ├── README.md
│   │   │   ├── __init__.py
│   │   │   ├── _harness.py
│   │   │   ├── test_cell1_prefix_durability.py
│   │   │   ├── test_cell2_consume_once.py
│   │   │   ├── test_cell3_rotation_atomicity.py
│   │   │   └── test_cell5_delivery_outbox_exactly_once.py
│   │   ├── vectors/   # 4 files
│   │   │   ├── discord.json
│   │   │   ├── slack.json
│   │   │   ├── telegram.json
│   │   │   └── whatsapp.json
│   │   ├── __init__.py
│   │   ├── test_profile_write_tripwire.py
│   │   └── test_vector_generator.py
│   ├── cron/   # 148 files
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_agent_scheduling_gate.py
│   │   ├── test_atomic_paused_creation.py
│   │   ├── test_blueprint_catalog.py
│   │   ├── test_bot_chat_cli_home.py
│   │   ├── test_bot_chat_delivery_child_env.py
│   │   ├── test_bot_chat_own_profile_multiplex_home.py
│   │   ├── test_bot_chat_pending.py
│   │   ├── test_bot_chat_pending_identity.py
│   │   ├── test_bot_chat_timeout_marker.py
│   │   ├── test_bot_chat_warning_replay.py
│   │   ├── test_catchup_policy.py
│   │   ├── test_claim_job_for_fire.py
│   │   ├── test_cleanup_timeout.py
│   │   ├── test_codex_execution_paths.py
│   │   ├── test_compute_next_run_dst.py
│   │   ├── test_compute_next_run_last_run_at.py
│   │   ├── test_context_from_response_extraction.py
│   │   ├── test_continuity_silent_audits.py
│   │   ├── test_cron_bot_chat_delivery.py
│   │   ├── test_cron_context_from.py
│   │   ├── test_cron_created_delivery.py
│   │   ├── test_cron_delivery_redaction.py
│   │   ├── test_cron_direct_api_call.py
│   │   ├── test_cron_direct_api_call_watchdog.py
│   │   ├── test_cron_emfile_stall.py
│   │   ├── test_cron_empty_payload.py
│   │   ├── test_cron_empty_turn_stays_silent.py
│   │   ├── test_cron_failure_deliver.py
│   │   ├── test_cron_failure_notice_copy.py
│   │   ├── test_cron_failure_summarizer_inactivity.py
│   │   ├── test_cron_home_target_profile_scope.py
│   │   ├── test_cron_import_error_skew_hint.py
│   │   ├── test_cron_inactivity_timeout.py
│   │   ├── test_cron_incidents.py
│   │   ├── test_cron_incidents_resolve.py
│   │   ├── test_cron_kanban_env_isolation.py
│   │   ├── test_cron_live_bot_delivery.py
│   │   ├── test_cron_live_delivery_confirmation.py
│   │   ├── test_cron_manage_profile_scope.py
│   │   ├── test_cron_mcp_toolset_empty_block.py
│   │   ├── test_cron_memory_contract.py
│   │   ├── test_cron_multiplex_desktop_ticker_scope.py
│   │   ├── test_cron_multiplex_inflight_release.py
│   │   ├── test_cron_multiplex_liveness_and_pools.py
│   │   ├── test_cron_multiplex_profile_route_preflight.py
│   │   ├── test_cron_multiplex_served_profile_parity.py
│   │   ├── test_cron_multiplex_shared_route_delivery.py
│   │   ├── test_cron_multiplex_tick_ownership.py
│   │   ├── test_cron_next_run_profile_timezone.py
│   │   ├── test_cron_no_agent.py
│   │   ├── test_cron_non_push_origin.py
│   │   ├── test_cron_origin_synthetic_thread.py
│   │   ├── test_cron_pinned_job_fallback.py
│   │   ├── test_cron_pre_agent_fallback_notice.py
│   │   ├── test_cron_profile_isolation.py
│   │   ├── test_cron_prompt_injection_skill.py
│   │   ├── test_cron_provider_pin.py
│   │   ├── test_cron_reasoning_effort.py
│   │   ├── test_cron_reconnect_only_rejection.py
│   │   ├── test_cron_relay_delivery_guards.py
│   │   ├── test_cron_relay_run_forward.py
│   │   ├── test_cron_run_metrics.py
│   │   ├── test_cron_run_stale_claim_reap.py
│   │   ├── test_cron_script.py
│   │   ├── test_cron_thread_seed_dm_keying.py
│   │   ├── test_cron_tick_stale_yield.py
│   │   ├── test_cron_ticker_drift.py
│   │   ├── test_cron_timezone_migration_catchup.py
│   │   ├── test_cron_windows_venv_abi.py
│   │   ├── test_cron_workdir.py
│   │   ├── test_cronjob_gateway_liveness.py
│   │   ├── test_dead_owner_claim_reclaim.py
│   │   ├── test_delivery_queue.py
│   │   ├── test_delivery_queue_retention_race.py
│   │   ├── test_dispatch_lateness_stamp.py
│   │   ├── test_due_scan_dst_fold.py
│   │   ├── test_due_stale_cron_edit.py
│   │   ├── test_duration_dst.py
│   │   ├── test_estop.py
│   │   ├── test_execution_ledger.py
│   │   ├── test_external_worker_secret_sources.py
│   │   ├── test_file_permissions.py
│   │   ├── test_fire_claim_lost_after_delivery.py
│   │   ├── test_fire_forward_failure_stamp.py
│   │   ├── test_idle_tick_config_skip.py
│   │   ├── test_inflight_stale_guard.py
│   │   ├── test_jobs.py
│   │   ├── test_jobs_changed_notify.py
│   │   ├── test_jobs_crossprocess_lock.py
│   │   ├── test_jobs_file_ownership.py
│   │   ├── test_jobs_shrink_merge.py
│   │   ├── test_last_failure_stamp.py
│   │   ├── test_lifecycle_guard_budget.py
│   │   ├── test_lifecycle_guard_heredoc_walk.py
│   │   ├── test_lifecycle_guard_live_db.py
│   │   ├── test_lifecycle_guard_profile_scan.py
│   │   ├── test_media_delivery_parity.py
│   │   ├── test_media_send_timeout.py
│   │   ├── test_mirror_origin_fallback.py
│   │   ├── test_misfire_backstop_oneshot_grace.py
│   │   ├── test_misfire_catchup.py
│   │   ├── test_missed_window_catchup.py
│   │   ├── test_monitor_kind.py
│   │   ├── test_notepad.py
│   │   ├── test_oneshot_dispatch_failure_run_claim.py
│   │   ├── test_oneshot_grace_due_scan.py
│   │   ├── test_oneshot_guard_warning.py
│   │   ├── test_owner_start_time_drift.py
│   │   ├── test_parallel_pool.py
│   │   ├── test_persisted_error_rearm_legality.py
│   │   ├── test_preflight_config.py
│   │   ├── test_preflight_credential_verdict_names_home.py
│   │   ├── test_preflight_managed_routes.py
│   │   ├── test_quota_hold.py
│   │   ├── test_recurring_persisted_error_recovery.py
│   │   ├── test_recurring_wedge_selfheal.py
│   │   ├── test_relay_fronted_delivery.py
│   │   ├── test_restart_safe_worker.py
│   │   ├── test_restart_safe_worker_death_evidence.py
│   │   ├── test_retirement_dispatch.py
│   │   ├── test_rewrite_skill_refs.py
│   │   ├── test_run_error_diagnostics.py
│   │   ├── test_run_one_job.py
│   │   ├── test_scheduled_occurrence.py
│   │   ├── test_scheduler.py
│   │   ├── test_scheduler_completion_verification.py
│   │   ├── test_scheduler_cron_session_isolation.py
│   │   ├── test_scheduler_provider.py
│   │   ├── test_scheduler_shutdown_guard.py
│   │   ├── test_script_claim_heartbeat.py
│   │   ├── test_sessiondb_init_hang.py
│   │   ├── test_shutdown_interrupt.py
│   │   ├── test_stale_module_leaf_imports.py
│   │   ├── test_stale_running_recovery.py
│   │   ├── test_suggestions.py
│   │   ├── test_terminal_job_rearm.py
│   │   ├── test_ticker_stall.py
│   │   ├── test_ticker_startup_survival.py
│   │   ├── test_timezone.py
│   │   ├── test_unreachable_retry.py
│   │   ├── test_upgrade_module_skew.py
│   │   ├── test_usage_audit_logger.py
│   │   ├── test_warning_delivery_policy.py
│   │   ├── test_warning_execution_outcome.py
│   │   ├── test_warning_transport_contract.py
│   │   └── test_worktree_maintenance_isolation.py
│   ├── dashboard/   # 1 files
│   │   └── test_ws_client_host.py
│   ├── desktop/   # 2 files
│   │   ├── test_appinstaller_check_script.py
│   │   └── test_check_store_update.py
│   ├── docker/   # 28 files
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_config_migration.py
│   │   ├── test_container_restart.py
│   │   ├── test_dashboard.py
│   │   ├── test_docker_exec_privilege_drop.py
│   │   ├── test_dump_build_sha.py
│   │   ├── test_gateway_bootstrap_state.py
│   │   ├── test_gateway_run_supervised.py
│   │   ├── test_home_override_scripts.py
│   │   ├── test_image_payload.py
│   │   ├── test_immutable_install.py
│   │   ├── test_immutable_install_permissions.py
│   │   ├── test_license_file_present.py
│   │   ├── test_log_dir_seed.py
│   │   ├── test_main_invocation.py
│   │   ├── test_profile_gateway.py
│   │   ├── test_puid_pgid_remap.py
│   │   ├── test_s6_profile_gateway_integration.py
│   │   ├── test_smoke.py
│   │   ├── test_sqlite_runtime.py
│   │   ├── test_stage2_browser_discovery.py
│   │   ├── test_tini_compat_shim.py
│   │   ├── test_toplevel_chown.py
│   │   ├── test_tui_passthrough.py
│   │   ├── test_tui_prebuilt_bundle.py
│   │   ├── test_user_flag_guard.py
│   │   └── test_zombie_reaping.py
│   ├── e2e/   # 236 files, 1 dirs
│   │   ├── core/   # 230 files, 20 dirs
│   │   │   ├── chaos/   # 9 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _agent_driver.py
│   │   │   │   ├── _gateway_fake_platform.py
│   │   │   │   ├── _gateway_harness.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _tui_rpc.py
│   │   │   │   ├── test_agent_turn_liveness.py
│   │   │   │   ├── test_gateway_turn_liveness.py
│   │   │   │   └── test_tui_gateway_turn_liveness.py
│   │   │   ├── cli_tmux/   # 2 files
│   │   │   │   ├── __init__.py
│   │   │   │   └── test_resize_scrollback.py
│   │   │   ├── compaction/   # 7 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── conftest.py
│   │   │   │   ├── test_compaction_auto.py
│   │   │   │   ├── test_compaction_kill9.py
│   │   │   │   ├── test_compaction_manual.py
│   │   │   │   └── test_compaction_summary_faults.py
│   │   │   ├── dashboard/   # 12 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _issue_helpers.py
│   │   │   │   ├── _pty_helpers.py
│   │   │   │   ├── _reaper.py
│   │   │   │   ├── fixture_catalog_mcp.py
│   │   │   │   ├── test_api_session_chat_limits.py
│   │   │   │   ├── test_dashboard_auth.py
│   │   │   │   ├── test_dashboard_mcp_install.py
│   │   │   │   ├── test_dashboard_profiles.py
│   │   │   │   ├── test_dashboard_pty.py
│   │   │   │   └── test_dashboard_sessions.py
│   │   │   ├── delivery/   # 6 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _cron_clock.py
│   │   │   │   ├── _fake_platform.py
│   │   │   │   ├── _pending_fixes.py
│   │   │   │   ├── test_cron_virtual_clock_soak.py
│   │   │   │   └── test_messaging_exactly_once.py
│   │   │   ├── history/   # 4 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── test_prefix_stability.py
│   │   │   │   └── test_transcript_ledger.py
│   │   │   ├── kanban/   # 7 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── test_kanban_decompose_billing.py
│   │   │   │   ├── test_kanban_dispatcher_restart.py
│   │   │   │   ├── test_kanban_rate_limit_review.py
│   │   │   │   ├── test_kanban_worker_contract.py
│   │   │   │   └── test_kanban_worker_sigkill.py
│   │   │   ├── live/   # 3 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   └── test_live_providers.py
│   │   │   ├── mcp_plugins/   # 7 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _plugin_helpers.py
│   │   │   │   ├── mcp_fixture_server.py
│   │   │   │   ├── test_mcp_stdio_conformance.py
│   │   │   │   ├── test_mcp_streamable_http.py
│   │   │   │   └── test_plugin_activation.py
│   │   │   ├── parity/   # 14 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _boot_contract.py
│   │   │   │   ├── _drive_acp.py
│   │   │   │   ├── _drive_cli.py
│   │   │   │   ├── _drive_cron.py
│   │   │   │   ├── _drive_gateway.py
│   │   │   │   ├── _drive_rpc.py
│   │   │   │   ├── _gateway_child.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── desktop_ready_parse.mjs
│   │   │   │   ├── fixture_mcp_server.py
│   │   │   │   ├── test_boot_contract.py
│   │   │   │   ├── test_entrypoint_parity.py
│   │   │   │   └── test_mcp_lifecycle.py
│   │   │   ├── platforms/   # 10 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _contract.py
│   │   │   │   ├── _drv_discord.py
│   │   │   │   ├── _drv_slack.py
│   │   │   │   ├── _drv_telegram.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _suite.py
│   │   │   │   ├── test_discord_contract.py
│   │   │   │   ├── test_slack_contract.py
│   │   │   │   └── test_telegram_contract.py
│   │   │   ├── providers/   # 42 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _anthropic_helpers.py
│   │   │   │   ├── _catalog_helpers.py
│   │   │   │   ├── _native_helpers.py
│   │   │   │   ├── _oauth_helpers.py
│   │   │   │   ├── _openai_helpers.py
│   │   │   │   ├── _openai_tui.py
│   │   │   │   ├── test_anthropic_compaction.py
│   │   │   │   ├── test_anthropic_discovery_and_aliases.py
│   │   │   │   ├── test_anthropic_errors.py
│   │   │   │   ├── test_anthropic_oracle.py
│   │   │   │   ├── test_anthropic_thinking_replay.py
│   │   │   │   ├── test_catalog_fallback.py
│   │   │   │   ├── test_catalog_listing.py
│   │   │   │   ├── test_catalog_matrix_0.py
│   │   │   │   ├── test_catalog_matrix_1.py
│   │   │   │   ├── test_catalog_matrix_2.py
│   │   │   │   ├── test_catalog_oauth.py
│   │   │   │   ├── test_chat_custom_endpoint.py
│   │   │   │   ├── test_chat_errors.py
│   │   │   │   ├── test_chat_reasoning_variants.py
│   │   │   │   ├── test_fallback_providers.py
│   │   │   │   ├── test_native_bedrock_converse_faults.py
│   │   │   │   ├── test_native_bedrock_converse_turns.py
│   │   │   │   ├── test_native_codex_app_server.py
│   │   │   │   ├── test_native_codex_app_server_faults.py
│   │   │   │   ├── test_native_copilot_acp.py
│   │   │   │   ├── test_native_copilot_acp_errors.py
│   │   │   │   ├── test_native_copilot_acp_streaming.py
│   │   │   │   ├── test_native_gemini_compaction.py
│   │   │   │   ├── test_native_gemini_errors.py
│   │   │   │   ├── test_native_gemini_schema.py
│   │   │   │   ├── test_native_gemini_tools.py
│   │   │   │   ├── test_native_vertex_errors.py
│   │   │   │   ├── test_native_vertex_recovery.py
│   │   │   │   ├── test_native_vertex_tools.py
│   │   │   │   ├── test_oauth_anthropic_refresh.py
│   │   │   │   ├── test_oauth_device_flow.py
│   │   │   │   ├── test_oauth_shared_pool.py
│   │   │   │   ├── test_openai_codex_pool.py
│   │   │   │   ├── test_openai_pricing.py
│   │   │   │   └── test_openai_responses.py
│   │   │   ├── security/   # 12 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _redact.py
│   │   │   │   ├── _scope.py
│   │   │   │   ├── _traversal.py
│   │   │   │   ├── test_approval_boundary.py
│   │   │   │   ├── test_attach_handshake.py
│   │   │   │   ├── test_profile_secret_scope.py
│   │   │   │   ├── test_secret_redaction.py
│   │   │   │   ├── test_secret_redaction_gateway.py
│   │   │   │   ├── test_store_traversal.py
│   │   │   │   └── test_workspace_escape.py
│   │   │   ├── sqlite/   # 5 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _roles.py
│   │   │   │   ├── test_compaction_contention.py
│   │   │   │   └── test_torture_chamber.py
│   │   │   ├── tenancy/   # 6 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _routing_helpers.py
│   │   │   │   ├── test_routing_truth_table.py
│   │   │   │   ├── test_two_tenant_desktop_backend.py
│   │   │   │   └── test_two_tenant_gateway.py
│   │   │   ├── terminal/   # 7 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _gateway_client.py
│   │   │   │   ├── _pty.py
│   │   │   │   ├── _vt.py
│   │   │   │   ├── test_interactive_roundtrip.py
│   │   │   │   ├── test_multiclient_session_model.py
│   │   │   │   └── test_terminal_transcript_pty.py
│   │   │   ├── tui_pty/   # 6 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── test_modals_resize.py
│   │   │   │   ├── test_resize_ledger.py
│   │   │   │   ├── test_resume_compress.py
│   │   │   │   └── test_wide_chars_interrupt.py
│   │   │   ├── upgrade/   # 51 files, 5 dirs
│   │   │   │   ├── git/   # 8 files
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   ├── _git_world.py
│   │   │   │   │   ├── _smart_http.py
│   │   │   │   │   ├── test_foreign_state.py
│   │   │   │   │   ├── test_local_modifications.py
│   │   │   │   │   ├── test_partial_clone.py
│   │   │   │   │   ├── test_shallow_install.py
│   │   │   │   │   └── test_truthful_outcome.py
│   │   │   │   ├── handoff/   # 9 files
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   ├── _handoff.py
│   │   │   │   │   ├── _ns_agent.py
│   │   │   │   │   ├── _nshost.py
│   │   │   │   │   ├── _scenario.py
│   │   │   │   │   ├── conftest.py
│   │   │   │   │   ├── test_handoff_from_head.py
│   │   │   │   │   ├── test_handoff_from_n1.py
│   │   │   │   │   └── test_update_network_failure.py
│   │   │   │   ├── hosts/   # 7 files
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   ├── _hosts.py
│   │   │   │   │   ├── test_libc_musl.py
│   │   │   │   │   ├── test_path_shapes.py
│   │   │   │   │   ├── test_paths.py
│   │   │   │   │   ├── test_paths_symlinked.py
│   │   │   │   │   └── test_permissions.py
│   │   │   │   ├── network/   # 8 files
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   ├── _netedge.py
│   │   │   │   │   ├── _nsbridge.py
│   │   │   │   │   ├── _seed.py
│   │   │   │   │   ├── test_mirrors.py
│   │   │   │   │   ├── test_offline_and_flaky.py
│   │   │   │   │   ├── test_proxy_only_egress.py
│   │   │   │   │   └── test_release_channel_records.py
│   │   │   │   ├── pm/   # 9 files
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   ├── _pm.py
│   │   │   │   │   ├── test_configured_features.py
│   │   │   │   │   ├── test_gateway_install_force.py
│   │   │   │   │   ├── test_generation_gc.py
│   │   │   │   │   ├── test_interpreter_hygiene.py
│   │   │   │   │   ├── test_interrupted_update.py
│   │   │   │   │   ├── test_restart_generations.py
│   │   │   │   │   └── test_stamps_and_doctor.py
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _install_helpers.py
│   │   │   │   ├── test_config_roundtrip_properties.py
│   │   │   │   ├── test_fresh_process_entrypoints.py
│   │   │   │   ├── test_install_fresh.py
│   │   │   │   ├── test_profile_update_cron.py
│   │   │   │   ├── test_update_userstate_import.py
│   │   │   │   ├── test_update_userstate_realistic.py
│   │   │   │   └── test_upgrade_path.py
│   │   │   ├── windows/   # 9 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _helpers.py
│   │   │   │   ├── _rpc.py
│   │   │   │   ├── test_boot_lifecycle.py
│   │   │   │   ├── test_cron_scripts.py
│   │   │   │   ├── test_prompt_paths.py
│   │   │   │   ├── test_state_db_guard.py
│   │   │   │   ├── test_terminal_tool.py
│   │   │   │   └── test_unicode_input.py
│   │   │   ├── windows_update/   # 8 files
│   │   │   │   ├── __init__.py
│   │   │   │   ├── _machine.py
│   │   │   │   ├── test_fresh_install_update.py
│   │   │   │   ├── test_gateway_across_update.py
│   │   │   │   ├── test_git_and_holders.py
│   │   │   │   ├── test_interpreter.py
│   │   │   │   ├── test_paths_and_acls.py
│   │   │   │   └── test_update_spares_other_installs.py
│   │   │   ├── __init__.py
│   │   │   ├── _pending_fixes.py
│   │   │   └── _pm_dependencies.py
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_discord_adapter.py
│   │   ├── test_platform_commands.py
│   │   ├── test_relay_native_anthropic_stream.py
│   │   └── test_relay_native_openai_stream.py
│   ├── evals/   # 3 files
│   │   ├── __init__.py
│   │   ├── test_codebase_navigability.py
│   │   └── test_compaction_jev_arm.py
│   ├── fakes/   # 20 files, 2 dirs
│   │   ├── platforms/   # 7 files, 2 dirs
│   │   │   ├── discord_shim/   # 1 files
│   │   │   │   └── sitecustomize.py
│   │   │   ├── slack_shim/   # 1 files
│   │   │   │   └── sitecustomize.py
│   │   │   ├── __init__.py
│   │   │   ├── _standin.py
│   │   │   ├── discord_standin.py
│   │   │   ├── slack_standin.py
│   │   │   └── telegram_standin.py
│   │   ├── providers/   # 12 files
│   │   │   ├── __init__.py
│   │   │   ├── anthropic_messages.py
│   │   │   ├── bedrock_converse.py
│   │   │   ├── catalog_fake.py
│   │   │   ├── catalog_oauth.py
│   │   │   ├── chat_variants.py
│   │   │   ├── codex_app_server.py
│   │   │   ├── copilot_acp.py
│   │   │   ├── gemini_native.py
│   │   │   ├── oauth_token_server.py
│   │   │   ├── openai_responses.py
│   │   │   └── vertex.py
│   │   └── fake_llm_provider.py
│   ├── fixtures/   # 8 files, 1 dirs
│   │   ├── plugins/   # 2 files, 1 dirs
│   │   │   └── example-dashboard/   # 2 files, 1 dirs
│   │   │       └── dashboard/   # 2 files
│   │   │           ├── manifest.json
│   │   │           └── plugin_api.py
│   │   ├── cua_driver_0_9_tools_list.json
│   │   ├── identifier_speech_corpus.json
│   │   ├── resolution_allowlist.json
│   │   ├── room_link_protocol_v2.json
│   │   ├── session-resume-active-turn.json
│   │   └── spark_failing_turn_shape.json
│   ├── gateway/   # 1006 files, 2 dirs
│   │   ├── platforms/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── test_yuanbao_recall_db_only.py
│   │   │   └── test_yuanbao_state_cleanup.py
│   │   ├── relay/   # 47 files
│   │   │   ├── __init__.py
│   │   │   ├── stub_connector.py
│   │   │   ├── test_auth.py
│   │   │   ├── test_channel_context_consume.py
│   │   │   ├── test_cold_opt_out.py
│   │   │   ├── test_descriptor.py
│   │   │   ├── test_explicit_disable.py
│   │   │   ├── test_handoff_relay_aliasing.py
│   │   │   ├── test_identity_token_resolver.py
│   │   │   ├── test_live_cards_flow_trace.py
│   │   │   ├── test_provision_secret_optional.py
│   │   │   ├── test_relay_ack_ambiguity.py
│   │   │   ├── test_relay_adapter.py
│   │   │   ├── test_relay_egress_declines.py
│   │   │   ├── test_relay_follow_up.py
│   │   │   ├── test_relay_format_hints.py
│   │   │   ├── test_relay_going_idle.py
│   │   │   ├── test_relay_inbound_dedupe.py
│   │   │   ├── test_relay_inchannel_continuable.py
│   │   │   ├── test_relay_interactive.py
│   │   │   ├── test_relay_interrupt.py
│   │   │   ├── test_relay_live_cards.py
│   │   │   ├── test_relay_media.py
│   │   │   ├── test_relay_multiplatform.py
│   │   │   ├── test_relay_multiplatform_semantics.py
│   │   │   ├── test_relay_passthrough.py
│   │   │   ├── test_relay_per_platform_caps.py
│   │   │   ├── test_relay_policy_send.py
│   │   │   ├── test_relay_prompt_ack_stream_isolation.py
│   │   │   ├── test_relay_registration.py
│   │   │   ├── test_relay_roundtrip.py
│   │   │   ├── test_relay_roundtrip_telegram.py
│   │   │   ├── test_relay_seal_cancellation.py
│   │   │   ├── test_relay_sheds_crypto.py
│   │   │   ├── test_relay_slack_dm_streaming.py
│   │   │   ├── test_relay_slack_prompt_dm_root.py
│   │   │   ├── test_relay_slack_unfurl.py
│   │   │   ├── test_relay_state_bounds.py
│   │   │   ├── test_relay_stream_semantics_gating.py
│   │   │   ├── test_relay_task_card_failures.py
│   │   │   ├── test_relay_threads.py
│   │   │   ├── test_relay_turn_keying.py
│   │   │   ├── test_self_provision.py
│   │   │   ├── test_wire_user_identity.py
│   │   │   ├── test_wire_voice_media.py
│   │   │   ├── test_ws_transport.py
│   │   │   └── test_ws_transport_hardening.py
│   │   ├── __init__.py
│   │   ├── _plugin_adapter_loader.py
│   │   ├── conftest.py
│   │   ├── feishu_helpers.py
│   │   ├── restart_test_helpers.py
│   │   ├── test_abandoned_turn_process_cleanup.py
│   │   ├── test_access_policy_mixin.py
│   │   ├── test_active_session_text_merge.py
│   │   ├── test_active_turn_recovery.py
│   │   ├── test_adapter_authz_secret_scope.py
│   │   ├── test_adapter_connect_classification.py
│   │   ├── test_adapter_guard_cache_race.py
│   │   ├── test_adapter_session_key_seam.py
│   │   ├── test_adapter_settings_profile_parity.py
│   │   ├── test_adapter_settings_scoped_precedence.py
│   │   ├── test_adapter_startup_secret_scope.py
│   │   ├── test_agent_cache.py
│   │   ├── test_agent_cache_pressure.py
│   │   ├── test_agent_cache_release_profile_scope.py
│   │   ├── test_agent_error_reply_401_hint.py
│   │   ├── test_agent_loop_stopped_hook.py
│   │   ├── test_agents_command_delegations.py
│   │   ├── test_allowed_channels_widening.py
│   │   ├── test_allowlist_qualified_ids.py
│   │   ├── test_allowlist_warning_platform_gate.py
│   │   ├── test_api_delegation_delivery_contract.py
│   │   ├── test_api_notification_outcomes.py
│   │   ├── test_api_server.py
│   │   ├── test_api_server_active_work_drain.py
│   │   ├── test_api_server_artifact_store_async.py
│   │   ├── test_api_server_bind_guard.py
│   │   ├── test_api_server_compaction_projection.py
│   │   ├── test_api_server_declared_conversation.py
│   │   ├── test_api_server_jobs.py
│   │   ├── test_api_server_media_data_urls.py
│   │   ├── test_api_server_memory_sessions.py
│   │   ├── test_api_server_multimodal.py
│   │   ├── test_api_server_multiplex_secret_scope.py
│   │   ├── test_api_server_normalize.py
│   │   ├── test_api_server_profile_prefix_misdelivery.py
│   │   ├── test_api_server_reasoning_ladder.py
│   │   ├── test_api_server_reasoning_nonstream.py
│   │   ├── test_api_server_reasoning_stream.py
│   │   ├── test_api_server_response_store_profile_scope.py
│   │   ├── test_api_server_responses_history_cap.py
│   │   ├── test_api_server_responses_history_dedupe.py
│   │   ├── test_api_server_room_dispatch.py
│   │   ├── test_api_server_room_grants.py
│   │   ├── test_api_server_runs.py
│   │   ├── test_api_server_runs_import_isolation.py
│   │   ├── test_api_server_sse_keepalive.py
│   │   ├── test_api_server_status_stream.py
│   │   ├── test_api_server_toolset.py
│   │   ├── test_api_server_transform_llm_output.py
│   │   ├── test_api_server_turn_boundary.py
│   │   ├── test_api_session_preflight.py
│   │   ├── test_approval_boundary.py
│   │   ├── test_approval_prompt_redaction.py
│   │   ├── test_approval_send_timeout_ambiguity.py
│   │   ├── test_approval_timeout_notice.py
│   │   ├── test_approvals_command.py
│   │   ├── test_approve_deny_commands.py
│   │   ├── test_async_delegation_session_binding.py
│   │   ├── test_async_delivery_capability.py
│   │   ├── test_async_media_cache.py
│   │   ├── test_async_session_db.py
│   │   ├── test_audio_cache.py
│   │   ├── test_auth_fallback.py
│   │   ├── test_auto_continue.py
│   │   ├── test_auto_reset_clean_context.py
│   │   ├── test_auto_reset_evicts_cached_agent.py
│   │   ├── test_auto_skill_title_input.py
│   │   ├── test_auto_voice_reply_format.py
│   │   ├── test_background_command.py
│   │   ├── test_background_process_notifications.py
│   │   ├── test_background_process_served_apiserver_wake.py
│   │   ├── test_base_auto_tts_output_format.py
│   │   ├── test_base_topic_sessions.py
│   │   ├── test_base_warning_owner_scope.py
│   │   ├── test_baseexception_turn_notify.py
│   │   ├── test_bluebubbles.py
│   │   ├── test_bot_loop_guard.py
│   │   ├── test_bounded_adapter_teardown.py
│   │   ├── test_branch_routing_columns.py
│   │   ├── test_branch_thread_command.py
│   │   ├── test_browser_control_api.py
│   │   ├── test_browser_control_artifacts.py
│   │   ├── test_browser_control_broker.py
│   │   ├── test_browser_control_broker_hardening.py
│   │   ├── test_browser_control_cloud.py
│   │   ├── test_busy_command.py
│   │   ├── test_busy_followup_after_session_release.py
│   │   ├── test_busy_followup_guard_release.py
│   │   ├── test_busy_redirect_anchor.py
│   │   ├── test_busy_requeue_hot_loop.py
│   │   ├── test_busy_session_ack.py
│   │   ├── test_busy_session_auth_bypass.py
│   │   ├── test_busy_session_profile_scope.py
│   │   ├── test_busy_steer_origin.py
│   │   ├── test_busy_steer_subagent_fanout.py
│   │   ├── test_busy_wake_admission.py
│   │   ├── test_buzz_adapter.py
│   │   ├── test_buzz_authz.py
│   │   ├── test_buzz_forum_kinds.py
│   │   ├── test_buzz_mention_resolution.py
│   │   ├── test_buzz_progress_thread_routing.py
│   │   ├── test_buzz_thread_topology.py
│   │   ├── test_buzz_websocket.py
│   │   ├── test_cached_agent_history_guard.py
│   │   ├── test_cached_agent_max_iterations.py
│   │   ├── test_cancel_background_drain.py
│   │   ├── test_cgroup_cleanup.py
│   │   ├── test_channel_continuity_hint.py
│   │   ├── test_channel_directory.py
│   │   ├── test_channel_directory_connected_only.py
│   │   ├── test_channel_overrides.py
│   │   ├── test_chat_completions_approval.py
│   │   ├── test_chat_completions_final_fallback.py
│   │   ├── test_chat_completions_tool_progress_optout.py
│   │   ├── test_checkpoint_config.py
│   │   ├── test_checkpoint_prune_housekeeping.py
│   │   ├── test_choice_picker.py
│   │   ├── test_cjk_fts_config_bridge.py
│   │   ├── test_clarify_active_session_bypass.py
│   │   ├── test_clarify_card_retire_on_timeout.py
│   │   ├── test_clarify_delivery_fallback.py
│   │   ├── test_clarify_progress_leak.py
│   │   ├── test_clarify_send_timeout_ambiguity.py
│   │   ├── test_clarify_thread_followup_not_swallowed.py
│   │   ├── test_clean_shutdown_marker.py
│   │   ├── test_cleanup_off_loop.py
│   │   ├── test_code_fence_tracking.py
│   │   ├── test_codex_hygiene_compaction.py
│   │   ├── test_command_bypass_active_session.py
│   │   ├── test_compaction_heartbeat_gateway_filter.py
│   │   ├── test_complete_path_at_filter.py
│   │   ├── test_completion_admission.py
│   │   ├── test_completion_delivery.py
│   │   ├── test_completion_session_boundary.py
│   │   ├── test_compress_command.py
│   │   ├── test_compress_focus.py
│   │   ├── test_compress_plugin_engine.py
│   │   ├── test_compress_preview.py
│   │   ├── test_compression_concurrent_sessions.py
│   │   ├── test_compression_failure_session_sync.py
│   │   ├── test_compression_in_flight_check.py
│   │   ├── test_compression_interrupt_demotion.py
│   │   ├── test_compression_progress_notices.py
│   │   ├── test_config.py
│   │   ├── test_config_driven_access_policy.py
│   │   ├── test_config_env_bridge_authority.py
│   │   ├── test_context_ref_expansion_runtime.py
│   │   ├── test_control_socket.py
│   │   ├── test_control_socket_pause.py
│   │   ├── test_control_socket_windows_live.py
│   │   ├── test_conversation_scope_funnel.py
│   │   ├── test_cron_active_work_drain.py
│   │   ├── test_cron_delivery_housekeeping.py
│   │   ├── test_cron_drain_floor.py
│   │   ├── test_cron_fire_webhook.py
│   │   ├── test_cron_interrupt_notification.py
│   │   ├── test_cron_profile_gate.py
│   │   ├── test_cron_shutdown_drain.py
│   │   ├── test_cron_ticks_every_profile.py
│   │   ├── test_custom_provider_request_overrides.py
│   │   ├── test_cwd_placeholder.py
│   │   ├── test_dead_targets.py
│   │   ├── test_decline_fallback_suppression.py
│   │   ├── test_dedupe_user_turns.py
│   │   ├── test_delegation_session_id_leak.py
│   │   ├── test_delete_session_no_resurrect.py
│   │   ├── test_delivery.py
│   │   ├── test_delivery_flood_invariants.py
│   │   ├── test_delivery_ledger.py
│   │   ├── test_delivery_ledger_fd_leak.py
│   │   ├── test_delivery_ledger_process_home.py
│   │   ├── test_delivery_ledger_producer.py
│   │   ├── test_delivery_ledger_single_connection.py
│   │   ├── test_delivery_silence_filter.py
│   │   ├── test_delivery_unknown_target.py
│   │   ├── test_destructive_slash_always_persist_report.py
│   │   ├── test_destructive_slash_confirm.py
│   │   ├── test_diagnostic_wake_presentation.py
│   │   ├── test_diff_command.py
│   │   ├── test_dingtalk.py
│   │   ├── test_dingtalk_reconnect_circuit_breaker.py
│   │   ├── test_discord_admission_thread_exemption.py
│   │   ├── test_discord_allow_bots_yaml_config.py
│   │   ├── test_discord_allowed_mentions.py
│   │   ├── test_discord_approval_mentions.py
│   │   ├── test_discord_attachment_download.py
│   │   ├── test_discord_attachment_receipts.py
│   │   ├── test_discord_bot_auth_bypass.py
│   │   ├── test_discord_bot_inline_mentions.py
│   │   ├── test_discord_channel_controls.py
│   │   ├── test_discord_channel_obfuscation.py
│   │   ├── test_discord_channel_prompts.py
│   │   ├── test_discord_channel_skills.py
│   │   ├── test_discord_clarify_buttons.py
│   │   ├── test_discord_component_auth.py
│   │   ├── test_discord_connect.py
│   │   ├── test_discord_document_handling.py
│   │   ├── test_discord_double_dispatch.py
│   │   ├── test_discord_edit_message_overflow.py
│   │   ├── test_discord_event_silence.py
│   │   ├── test_discord_exec_approval_content.py
│   │   ├── test_discord_format.py
│   │   ├── test_discord_free_response.py
│   │   ├── test_discord_home_link.py
│   │   ├── test_discord_imports.py
│   │   ├── test_discord_liveness.py
│   │   ├── test_discord_missed_message_backfill.py
│   │   ├── test_discord_model_picker.py
│   │   ├── test_discord_model_picker_partition.py
│   │   ├── test_discord_pending_text_batch_shutdown.py
│   │   ├── test_discord_platform_events.py
│   │   ├── test_discord_plugin_setup.py
│   │   ├── test_discord_prompt_content_siblings.py
│   │   ├── test_discord_prompt_timeout_config.py
│   │   ├── test_discord_race_polish.py
│   │   ├── test_discord_reactions.py
│   │   ├── test_discord_reply_mode.py
│   │   ├── test_discord_roles_dm_scope.py
│   │   ├── test_discord_send.py
│   │   ├── test_discord_slash_auth.py
│   │   ├── test_discord_slash_commands.py
│   │   ├── test_discord_split_cap.py
│   │   ├── test_discord_sync_limit.py
│   │   ├── test_discord_thread_persistence.py
│   │   ├── test_discord_thread_slash_expired_defer.py
│   │   ├── test_discord_triggering_note_persistence.py
│   │   ├── test_discord_username_allowlist_env_reload.py
│   │   ├── test_discord_view_base_parity.py
│   │   ├── test_discord_voice_mixer.py
│   │   ├── test_disk_status.py
│   │   ├── test_display_config.py
│   │   ├── test_display_null_turn_wiring.py
│   │   ├── test_dm_topics.py
│   │   ├── test_document_cache.py
│   │   ├── test_document_context_note.py
│   │   ├── test_draft_id_restart_uniqueness.py
│   │   ├── test_drain_active_work_report.py
│   │   ├── test_duplicate_reply_suppression.py
│   │   ├── test_duplicate_user_message.py
│   │   ├── test_email.py
│   │   ├── test_email_charset_fallback.py
│   │   ├── test_email_imap_id_protocol.py
│   │   ├── test_email_robustness.py
│   │   ├── test_email_secret_scope.py
│   │   ├── test_empty_model_fallback.py
│   │   ├── test_empty_model_recovery.py
│   │   ├── test_empty_sentinel_rewrite_copy.py
│   │   ├── test_env_override_explicit_disable.py
│   │   ├── test_ephemeral_reply.py
│   │   ├── test_escape_reasoning_fences.py
│   │   ├── test_exec_approval_template.py
│   │   ├── test_exec_approval_timeout_notice.py
│   │   ├── test_executor_pool_isolation.py
│   │   ├── test_external_drain_control.py
│   │   ├── test_extract_local_files.py
│   │   ├── test_failure_writer_ownership.py
│   │   ├── test_fallback_chain_reload.py
│   │   ├── test_fast_command.py
│   │   ├── test_faulthandler_no_stderr.py
│   │   ├── test_feishu.py
│   │   ├── test_feishu_approval_buttons.py
│   │   ├── test_feishu_bot_admission.py
│   │   ├── test_feishu_bot_auth_bypass.py
│   │   ├── test_feishu_channel_prompts.py
│   │   ├── test_feishu_comment.py
│   │   ├── test_feishu_comment_rules.py
│   │   ├── test_feishu_group_policy_surfacing.py
│   │   ├── test_feishu_lazy_import.py
│   │   ├── test_feishu_meeting_invite.py
│   │   ├── test_feishu_onboard.py
│   │   ├── test_feishu_profile_scope_hops.py
│   │   ├── test_feishu_sdk_executor.py
│   │   ├── test_feishu_table_markdown.py
│   │   ├── test_feishu_voice_message_type.py
│   │   ├── test_feishu_ws_multiplex_isolation.py
│   │   ├── test_fence_chunker.py
│   │   ├── test_fifo_overflow_rescue.py
│   │   ├── test_finalize_session_off_loop.py
│   │   ├── test_first_turn_session_meta_rebaseline.py
│   │   ├── test_footer_command_mid_run.py
│   │   ├── test_free_tier_gateway_boot.py
│   │   ├── test_free_tier_startup_notice.py
│   │   ├── test_fresh_reset_skill_injection.py
│   │   ├── test_gateway_command_dispatch_minimal.py
│   │   ├── test_gateway_command_help.py
│   │   ├── test_gateway_command_line_matcher.py
│   │   ├── test_gateway_history_persistence_stamp.py
│   │   ├── test_gateway_inline_bootstrap_identity.py
│   │   ├── test_gateway_liveness_home_guard.py
│   │   ├── test_gateway_mcp_oauth_unattended.py
│   │   ├── test_gateway_platform_event_hook.py
│   │   ├── test_gateway_process_exit.py
│   │   ├── test_gateway_shutdown.py
│   │   ├── test_gateway_silence_tokens.py
│   │   ├── test_gateway_streaming_nested_config.py
│   │   ├── test_gateway_trust_env.py
│   │   ├── test_gateway_utf8_encoding.py
│   │   ├── test_goal_continuation_drain.py
│   │   ├── test_goal_gate_access.py
│   │   ├── test_goal_max_turns_config.py
│   │   ├── test_goal_resume_restart.py
│   │   ├── test_goal_status_notice.py
│   │   ├── test_goal_verdict_send.py
│   │   ├── test_google_chat.py
│   │   ├── test_google_chat_oauth_dependencies.py
│   │   ├── test_grid_sweep_gateway_diagnostics.py
│   │   ├── test_handoff_owned_recovery.py
│   │   ├── test_handoff_secondary_profile_adapter.py
│   │   ├── test_handoff_thread_session_key.py
│   │   ├── test_handoff_watcher_async_db.py
│   │   ├── test_handoff_watcher_multiprofile.py
│   │   ├── test_handoff_watcher_resilience.py
│   │   ├── test_heartbeat_acceptance.py
│   │   ├── test_heartbeat_execution_ownership.py
│   │   ├── test_heartbeat_poller.py
│   │   ├── test_heartbeat_session_boundaries.py
│   │   ├── test_heartbeat_watch_lifecycle.py
│   │   ├── test_heartbeat_watch_restore.py
│   │   ├── test_history_media_current_turn.py
│   │   ├── test_home_target_env_var.py
│   │   ├── test_homeassistant.py
│   │   ├── test_hooks.py
│   │   ├── test_host_attach_lifecycle.py
│   │   ├── test_host_attach_standalone.py
│   │   ├── test_host_gateway_lock_refusal.py
│   │   ├── test_host_gateway_profile_env.py
│   │   ├── test_host_rendezvous.py
│   │   ├── test_host_rendezvous_windows.py
│   │   ├── test_host_topology.py
│   │   ├── test_hosted_room_discussion.py
│   │   ├── test_hosted_room_driver.py
│   │   ├── test_hosted_room_execution_policy.py
│   │   ├── test_hosted_room_gateway_lifecycle.py
│   │   ├── test_hosted_room_links.py
│   │   ├── test_hosted_room_peer.py
│   │   ├── test_hosted_room_replicas.py
│   │   ├── test_hosted_rooms.py
│   │   ├── test_hosted_rooms_read_path.py
│   │   ├── test_housekeeping_profile_scope.py
│   │   ├── test_hygiene_compaction_keeps_seeded_prompt.py
│   │   ├── test_hygiene_deferred_work_drain.py
│   │   ├── test_hygiene_failure_cooldown_ladder.py
│   │   ├── test_hygiene_no_commit_reason.py
│   │   ├── test_hygiene_warning_lifecycle.py
│   │   ├── test_identity_canonical_ingress.py
│   │   ├── test_image_input_routing_runtime.py
│   │   ├── test_import_preserves_tui_cwd.py
│   │   ├── test_inbound_media_profile_scope.py
│   │   ├── test_incomplete_gateway_turns.py
│   │   ├── test_interactive_prompt_base.py
│   │   ├── test_interim_only_consumer_warning.py
│   │   ├── test_interim_send_lanes.py
│   │   ├── test_internal_event_bypass_pairing.py
│   │   ├── test_internal_event_never_interrupts_busy_session.py
│   │   ├── test_internal_event_pin_wiring.py
│   │   ├── test_internal_notification_marker.py
│   │   ├── test_interrupt_keeps_parked_internal_wake.py
│   │   ├── test_irc_adapter.py
│   │   ├── test_kanban_auto_decompose_live.py
│   │   ├── test_kanban_auto_decompose_secret_scope.py
│   │   ├── test_kanban_changes_requested_notifier.py
│   │   ├── test_kanban_multiplex_served_profile_parity.py
│   │   ├── test_kanban_notifier.py
│   │   ├── test_kanban_notifier_apiserver_wake.py
│   │   ├── test_kanban_notifier_served_apiserver_wake.py
│   │   ├── test_kanban_notifier_wake_only_ordering.py
│   │   ├── test_kanban_notifier_watcher_dispatch_gate.py
│   │   ├── test_kanban_notifier_zero_sub_gate.py
│   │   ├── test_kanban_reconcile_orphans.py
│   │   ├── test_kanban_route_anchor_capture.py
│   │   ├── test_kanban_routed_transport.py
│   │   ├── test_kanban_wake_acceptance.py
│   │   ├── test_kanban_wake_scope.py
│   │   ├── test_keep_typing_timeout.py
│   │   ├── test_late_plugin_rewire.py
│   │   ├── test_launch_profile_scope_fallback.py
│   │   ├── test_launchd_exit_timeout_drain_cap.py
│   │   ├── test_lifecycle_ledger.py
│   │   ├── test_lifecycle_state_db_check.py
│   │   ├── test_line_plugin.py
│   │   ├── test_load_transcript_db_only.py
│   │   ├── test_local_model_connection_reply.py
│   │   ├── test_login_command.py
│   │   ├── test_loop_command.py
│   │   ├── test_loop_exception_handler.py
│   │   ├── test_loop_liveness_watchdog.py
│   │   ├── test_matrix.py
│   │   ├── test_matrix_approval_reaction_fail_closed.py
│   │   ├── test_matrix_crypto_store_per_profile.py
│   │   ├── test_matrix_deps_rebind.py
│   │   ├── test_matrix_dm_invite_recording.py
│   │   ├── test_matrix_exec_approval.py
│   │   ├── test_matrix_handoff_thread.py
│   │   ├── test_matrix_latex_maths.py
│   │   ├── test_matrix_media_filename.py
│   │   ├── test_matrix_media_gate_before_download.py
│   │   ├── test_matrix_mention.py
│   │   ├── test_matrix_message_event_metadata.py
│   │   ├── test_matrix_message_length.py
│   │   ├── test_matrix_pending_invite_auth.py
│   │   ├── test_matrix_plugin_setup.py
│   │   ├── test_matrix_project_context_isolation.py
│   │   ├── test_matrix_recovery_key_scope.py
│   │   ├── test_matrix_send_voice_dispatch.py
│   │   ├── test_matrix_voice.py
│   │   ├── test_mattermost.py
│   │   ├── test_mattermost_plugin_setup.py
│   │   ├── test_max_concurrent_sessions.py
│   │   ├── test_mcp_reload_refreshes_cached_agents.py
│   │   ├── test_mcp_shutdown_profile_passes.py
│   │   ├── test_media_cache.py
│   │   ├── test_media_cache_cleanup_signature.py
│   │   ├── test_media_download_retry.py
│   │   ├── test_media_extraction.py
│   │   ├── test_media_metadata_contract.py
│   │   ├── test_media_only_outcome.py
│   │   ├── test_media_resend_dedup.py
│   │   ├── test_media_spaced_paths_and_history_dedupe.py
│   │   ├── test_media_tag_cleanup.py
│   │   ├── test_media_tag_formatting_variants.py
│   │   ├── test_media_tag_separator.py
│   │   ├── test_media_terminal_sentinel.py
│   │   ├── test_memory_flush_on_reset.py
│   │   ├── test_memory_monitor.py
│   │   ├── test_memory_status.py
│   │   ├── test_memory_trim_housekeeping.py
│   │   ├── test_message_deduplicator.py
│   │   ├── test_message_timestamps.py
│   │   ├── test_mirror.py
│   │   ├── test_mixed_attachment_routing.py
│   │   ├── test_moa_one_shot_restore.py
│   │   ├── test_model_command_async_offload.py
│   │   ├── test_model_command_context_offload.py
│   │   ├── test_model_command_custom_providers.py
│   │   ├── test_model_command_expensive_confirm.py
│   │   ├── test_model_command_flat_string_config.py
│   │   ├── test_model_command_profile_config.py
│   │   ├── test_model_command_reasoning_flag.py
│   │   ├── test_model_command_request_overrides.py
│   │   ├── test_model_picker_persist.py
│   │   ├── test_model_switch_persistence.py
│   │   ├── test_msgraph_webhook.py
│   │   ├── test_multiplex_adapter_registry.py
│   │   ├── test_multiplex_adapter_session_key_namespace.py
│   │   ├── test_multiplex_api_server_routing.py
│   │   ├── test_multiplex_background_task_scope.py
│   │   ├── test_multiplex_busy_input_mode.py
│   │   ├── test_multiplex_credential_isolation.py
│   │   ├── test_multiplex_docker_media_delivery_scope.py
│   │   ├── test_multiplex_endpoint_identity_scope.py
│   │   ├── test_multiplex_hot_serve.py
│   │   ├── test_multiplex_http_routing.py
│   │   ├── test_multiplex_interactive_auth.py
│   │   ├── test_multiplex_lifecycle.py
│   │   ├── test_multiplex_log_routing.py
│   │   ├── test_multiplex_mcp_discovery.py
│   │   ├── test_multiplex_notice_egress_profile_adapter.py
│   │   ├── test_multiplex_pairing_stores.py
│   │   ├── test_multiplex_phase0.py
│   │   ├── test_multiplex_primary_token_scope.py
│   │   ├── test_multiplex_process_global_sinks.py
│   │   ├── test_multiplex_process_memo_scope.py
│   │   ├── test_multiplex_profile_authz.py
│   │   ├── test_multiplex_residue_parity.py
│   │   ├── test_multiplex_routing_authz.py
│   │   ├── test_multiplex_secondary_port_binding_env.py
│   │   ├── test_multiplex_served_profile_parity.py
│   │   ├── test_multiplex_session_db_profile_scope.py
│   │   ├── test_multiplex_shared_ingress.py
│   │   ├── test_multiplex_toolsets_profile_isolation.py
│   │   ├── test_multiplex_transport_matrix.py
│   │   ├── test_multiplex_unserved_shared_ingress.py
│   │   ├── test_multiplex_yaml_env_bridge_isolation.py
│   │   ├── test_native_image_buffer_isolation.py
│   │   ├── test_native_producer_owner_matrix.py
│   │   ├── test_native_stream_warning_composition.py
│   │   ├── test_native_warning_coverage.py
│   │   ├── test_normalize_empty_agent_response.py
│   │   ├── test_notice_delivery.py
│   │   ├── test_notice_rendering.py
│   │   ├── test_notify_fatal_error_shield.py
│   │   ├── test_ntfy_plugin.py
│   │   ├── test_ogg_opus_transcode_routing.py
│   │   ├── test_orphan_exit_grace.py
│   │   ├── test_output_caps_removed.py
│   │   ├── test_own_policy_startup_gate.py
│   │   ├── test_owner_liveness_drift.py
│   │   ├── test_pairing.py
│   │   ├── test_pairing_allowlist_bypass.py
│   │   ├── test_peer_dm_hidden_e2e.py
│   │   ├── test_peer_dm_into_open_bot_chat.py
│   │   ├── test_peer_dm_transient_retry.py
│   │   ├── test_pending_drain_no_recursion.py
│   │   ├── test_pending_drain_race.py
│   │   ├── test_pending_queue_spool.py
│   │   ├── test_pending_steer_drain.py
│   │   ├── test_personality_routed_profile.py
│   │   ├── test_pii_redaction.py
│   │   ├── test_plaintext_approval_routing.py
│   │   ├── test_planned_restart_notice_multiplex.py
│   │   ├── test_planned_stop_watcher.py
│   │   ├── test_platform_adapter_i18n.py
│   │   ├── test_platform_authz_scope.py
│   │   ├── test_platform_base.py
│   │   ├── test_platform_connected_checkers.py
│   │   ├── test_platform_http_client_limits.py
│   │   ├── test_platform_plugin_handlers.py
│   │   ├── test_platform_reconnect.py
│   │   ├── test_platform_reconnect_fd_leak.py
│   │   ├── test_platform_registry.py
│   │   ├── test_platform_shared_metrics.py
│   │   ├── test_plugin_check_housekeeping.py
│   │   ├── test_plugin_message_injection.py
│   │   ├── test_pm_activation.py
│   │   ├── test_poller_fd_lifecycle.py
│   │   ├── test_post_delivery_callback_chaining.py
│   │   ├── test_post_stream_media_delivery.py
│   │   ├── test_pre_agent_fallback_notice.py
│   │   ├── test_pre_gateway_dispatch.py
│   │   ├── test_priority_path_compression_demotion.py
│   │   ├── test_process_cmdline_source.py
│   │   ├── test_process_hermes_home_expansion.py
│   │   ├── test_profile_identity_purge.py
│   │   ├── test_profile_isolation_runtime.py
│   │   ├── test_profile_resolution.py
│   │   ├── test_profile_routing.py
│   │   ├── test_profile_serve_signature.py
│   │   ├── test_profile_signature_during_connect.py
│   │   ├── test_profile_spool_recovery.py
│   │   ├── test_prompt_decline_no_fallback.py
│   │   ├── test_prompt_tail_freeze.py
│   │   ├── test_proxy_mode.py
│   │   ├── test_purge_profile_routing.py
│   │   ├── test_qqbot.py
│   │   ├── test_qqbot_credential_isolation.py
│   │   ├── test_qqbot_scope_paths.py
│   │   ├── test_qqbot_update_prompt_key.py
│   │   ├── test_queue_command.py
│   │   ├── test_queue_consumption.py
│   │   ├── test_queued_final_ledger.py
│   │   ├── test_queued_followup_final_delivery.py
│   │   ├── test_queued_followup_processing_hooks.py
│   │   ├── test_queued_native_image_session_key.py
│   │   ├── test_raft_adapter.py
│   │   ├── test_readiness.py
│   │   ├── test_reaped_eviction_interrupts_run.py
│   │   ├── test_reaped_session_recovery.py
│   │   ├── test_reaper_profile_scope.py
│   │   ├── test_reasoning_command.py
│   │   ├── test_reasoning_config_per_model.py
│   │   ├── test_reconnect_attention_profile_scope.py
│   │   ├── test_rekey_profile_routing.py
│   │   ├── test_relay_completion_injection_routing.py
│   │   ├── test_relay_delivery_followups.py
│   │   ├── test_relay_final_delivery_incident.py
│   │   ├── test_relay_injection_egress_priming.py
│   │   ├── test_relay_seal_failure.py
│   │   ├── test_relay_source_platform_metrics.py
│   │   ├── test_relay_teardown_drain.py
│   │   ├── test_relay_upstream_authz.py
│   │   ├── test_reload_signal_logs_graceful_restart.py
│   │   ├── test_reload_skills_command.py
│   │   ├── test_reload_skills_discord_resync.py
│   │   ├── test_remote_media_fetch.py
│   │   ├── test_replace_child_reap.py
│   │   ├── test_replace_ownership_guard.py
│   │   ├── test_replay_entry_fields.py
│   │   ├── test_reply_to_injection.py
│   │   ├── test_reset_button_deadlock.py
│   │   ├── test_response_filters.py
│   │   ├── test_restart_after_turn.py
│   │   ├── test_restart_drain.py
│   │   ├── test_restart_drain_recovery_dedup.py
│   │   ├── test_restart_notice_replay.py
│   │   ├── test_restart_notification.py
│   │   ├── test_restart_redelivery_dedup.py
│   │   ├── test_restart_resume_pending.py
│   │   ├── test_restart_service_detection.py
│   │   ├── test_resume_command.py
│   │   ├── test_retired_session_reset_notice.py
│   │   ├── test_retry_replacement.py
│   │   ├── test_review_command.py
│   │   ├── test_rich_sent_store_off_loop.py
│   │   ├── test_routing_save_fast_path.py
│   │   ├── test_run_cleanup_progress.py
│   │   ├── test_run_progress_interrupt.py
│   │   ├── test_run_progress_topics.py
│   │   ├── test_run_tool_media_re.py
│   │   ├── test_runner_fatal_adapter.py
│   │   ├── test_runner_startup_failures.py
│   │   ├── test_running_agent_session_toggles.py
│   │   ├── test_runtime_config_env_expansion.py
│   │   ├── test_runtime_env_reload_config_authority.py
│   │   ├── test_runtime_footer.py
│   │   ├── test_runtime_provider_override_target_model.py
│   │   ├── test_safe_adapter_disconnect.py
│   │   ├── test_save_command_delivery.py
│   │   ├── test_scale_to_zero.py
│   │   ├── test_scale_to_zero_dashboard_client.py
│   │   ├── test_scale_to_zero_watcher.py
│   │   ├── test_send_error_classification.py
│   │   ├── test_send_image_file.py
│   │   ├── test_send_multiple_images.py
│   │   ├── test_send_retry.py
│   │   ├── test_send_retry_hooks.py
│   │   ├── test_send_voice_dispatch_signatures.py
│   │   ├── test_send_voice_reply_notify.py
│   │   ├── test_session.py
│   │   ├── test_session_api.py
│   │   ├── test_session_boundary_security_state.py
│   │   ├── test_session_chat_approval.py
│   │   ├── test_session_context_inheritance.py
│   │   ├── test_session_continuity.py
│   │   ├── test_session_db_corrupt_fallback.py
│   │   ├── test_session_db_handle_sharing.py
│   │   ├── test_session_db_recovery.py
│   │   ├── test_session_db_replaced_fallback.py
│   │   ├── test_session_db_warning_recheck.py
│   │   ├── test_session_degraded_db_continuity.py
│   │   ├── test_session_dm_thread_seeding.py
│   │   ├── test_session_env.py
│   │   ├── test_session_hygiene.py
│   │   ├── test_session_hygiene_turnhold_adoption.py
│   │   ├── test_session_id_cache_coherence.py
│   │   ├── test_session_identity.py
│   │   ├── test_session_identity_restore.py
│   │   ├── test_session_info.py
│   │   ├── test_session_list_allowed_sources.py
│   │   ├── test_session_load_bool.py
│   │   ├── test_session_messages_shutdown_preserve.py
│   │   ├── test_session_model_override_credential_pool.py
│   │   ├── test_session_model_override_persistence.py
│   │   ├── test_session_model_override_routing.py
│   │   ├── test_session_model_reset.py
│   │   ├── test_session_override_thread_recovery.py
│   │   ├── test_session_race_guard.py
│   │   ├── test_session_recovery.py
│   │   ├── test_session_reset_notify.py
│   │   ├── test_session_split_brain.py
│   │   ├── test_session_stall_watchdog.py
│   │   ├── test_session_state_cleanup.py
│   │   ├── test_session_store_expiry_finalized.py
│   │   ├── test_session_store_lock_io.py
│   │   ├── test_session_store_prune.py
│   │   ├── test_session_store_runtime_stale_guard.py
│   │   ├── test_session_store_stale_prune.py
│   │   ├── test_session_time_persistence.py
│   │   ├── test_session_title_rename_lane.py
│   │   ├── test_sethome_synthetic_thread.py
│   │   ├── test_setup_feishu.py
│   │   ├── test_shared_adapter_utils.py
│   │   ├── test_shared_group_sender_prefix.py
│   │   ├── test_shared_platform_boilerplate.py
│   │   ├── test_shutdown_cache_cleanup.py
│   │   ├── test_shutdown_executor_quiesce.py
│   │   ├── test_shutdown_flush.py
│   │   ├── test_shutdown_forensics.py
│   │   ├── test_shutdown_inflight_transcript_flush.py
│   │   ├── test_shutdown_kill_off_loop.py
│   │   ├── test_shutdown_memory_provider_messages.py
│   │   ├── test_shutdown_teardown_profile_scope.py
│   │   ├── test_shutdown_watchdog.py
│   │   ├── test_signal.py
│   │   ├── test_signal_format.py
│   │   ├── test_signal_rate_limit.py
│   │   ├── test_silent_partial_delivery.py
│   │   ├── test_simplex_plugin.py
│   │   ├── test_skill_slash_offloop.py
│   │   ├── test_skip_context_files_wiring.py
│   │   ├── test_slack.py
│   │   ├── test_slack_api_human_senders.py
│   │   ├── test_slack_approval_buttons.py
│   │   ├── test_slack_block_kit.py
│   │   ├── test_slack_block_kit_adapter.py
│   │   ├── test_slack_bot_auth_bypass.py
│   │   ├── test_slack_channel_session_scope.py
│   │   ├── test_slack_channel_skills.py
│   │   ├── test_slack_clarify_buttons.py
│   │   ├── test_slack_cron_continuable_surface.py
│   │   ├── test_slack_dedup_ttl.py
│   │   ├── test_slack_download_redirects.py
│   │   ├── test_slack_download_ssrf.py
│   │   ├── test_slack_ignore_other_user_mentions.py
│   │   ├── test_slack_log_noise.py
│   │   ├── test_slack_mention.py
│   │   ├── test_slack_mention_humanization.py
│   │   ├── test_slack_model_picker.py
│   │   ├── test_slack_native_streaming.py
│   │   ├── test_slack_pasted_tables.py
│   │   ├── test_slack_peer_agent_smoke.py
│   │   ├── test_slack_plugin_action_handlers.py
│   │   ├── test_slack_plugin_setup.py
│   │   ├── test_slack_relay_parent_command.py
│   │   ├── test_slack_reply_expected.py
│   │   ├── test_slack_require_mention_channels.py
│   │   ├── test_slack_runner_ignored_channels.py
│   │   ├── test_slack_sdk_response.py
│   │   ├── test_slack_send_retry.py
│   │   ├── test_slack_socket_reconnect_heal.py
│   │   ├── test_slack_status_update.py
│   │   ├── test_slack_thread_require_mention.py
│   │   ├── test_slack_turn_recipient_identity.py
│   │   ├── test_slack_unfurl_duplicate_turn.py
│   │   ├── test_slack_unfurl_nested_blocks_budget.py
│   │   ├── test_slack_wake_external_bot_messages.py
│   │   ├── test_slash_access.py
│   │   ├── test_slash_access_dispatch.py
│   │   ├── test_slash_command_metrics.py
│   │   ├── test_slash_command_profile_scope.py
│   │   ├── test_slash_config_writes_routed_profile.py
│   │   ├── test_slash_dispatch_routed_scope.py
│   │   ├── test_sms.py
│   │   ├── test_split_final_suffix_reconcile.py
│   │   ├── test_sse_agent_cancel.py
│   │   ├── test_sse_frame.py
│   │   ├── test_ssl_cert_detection.py
│   │   ├── test_stacked_skill_platform_disabled.py
│   │   ├── test_stale_base_url_api_mode.py
│   │   ├── test_stale_confirmation_expiry.py
│   │   ├── test_stale_finalize_suppression.py
│   │   ├── test_stale_platform_lock_retryable.py
│   │   ├── test_stale_self_heal_agent_cache_eviction.py
│   │   ├── test_standalone_gateway_launch_scope.py
│   │   ├── test_standalone_injected_config.py
│   │   ├── test_standalone_send_redaction.py
│   │   ├── test_startup_agent_budget_log.py
│   │   ├── test_startup_connect_parallel.py
│   │   ├── test_startup_environment_probe.py
│   │   ├── test_startup_failed_platform_reports_degraded.py
│   │   ├── test_startup_launch_profile_hooks_scope.py
│   │   ├── test_startup_model_context_warmup.py
│   │   ├── test_startup_no_eager_platform_install.py
│   │   ├── test_startup_restart_race.py
│   │   ├── test_startup_warmup_logger_offloop.py
│   │   ├── test_startup_warmup_profile_scope.py
│   │   ├── test_startup_watchdog.py
│   │   ├── test_status.py
│   │   ├── test_status_command.py
│   │   ├── test_status_free_tier_line.py
│   │   ├── test_status_phrases.py
│   │   ├── test_status_strict_identity_live.py
│   │   ├── test_stderr_formatting.py
│   │   ├── test_steer_command.py
│   │   ├── test_steer_fifo_overwrite.py
│   │   ├── test_sticker_cache.py
│   │   ├── test_sticker_cache_off_loop.py
│   │   ├── test_stop_chat_scope.py
│   │   ├── test_stop_ends_background_delegations.py
│   │   ├── test_stop_thread_sibling.py
│   │   ├── test_stream_abandon_on_turn_death.py
│   │   ├── test_stream_consumer.py
│   │   ├── test_stream_consumer_continuation_cut.py
│   │   ├── test_stream_consumer_draft.py
│   │   ├── test_stream_consumer_fresh_final.py
│   │   ├── test_stream_consumer_hot_reload.py
│   │   ├── test_stream_consumer_oversized_leftover.py
│   │   ├── test_stream_consumer_silence.py
│   │   ├── test_stream_consumer_thread_routing.py
│   │   ├── test_stream_consumer_tool_progress.py
│   │   ├── test_stream_consumer_wecom_native.py
│   │   ├── test_stream_edit_flood_retry_after.py
│   │   ├── test_stream_events.py
│   │   ├── test_stream_final_contract.py
│   │   ├── test_streaming_tts_consumer.py
│   │   ├── test_streaming_tts_gateway_regression.py
│   │   ├── test_strip_markdown_links.py
│   │   ├── test_stt_config.py
│   │   ├── test_stt_transcript_echo_config.py
│   │   ├── test_stuck_loop.py
│   │   ├── test_subagent_failure_notice.py
│   │   ├── test_subagent_protection.py
│   │   ├── test_suppression_contract_matrix.py
│   │   ├── test_switch_session_keeps_model_override.py
│   │   ├── test_systemd_notify.py
│   │   ├── test_systemd_stop_mark.py
│   │   ├── test_systemd_watchdog_lifecycle.py
│   │   ├── test_table_helpers.py
│   │   ├── test_task_card_destination_preflight.py
│   │   ├── test_teams.py
│   │   ├── test_teams_dotenv_isolation.py
│   │   ├── test_teams_pipeline_runtime_wiring.py
│   │   ├── test_telegram_approval_buttons.py
│   │   ├── test_telegram_audio_vs_voice.py
│   │   ├── test_telegram_auth_check.py
│   │   ├── test_telegram_bot_auth_bypass.py
│   │   ├── test_telegram_callback_auth_fail_closed.py
│   │   ├── test_telegram_caption_merge.py
│   │   ├── test_telegram_channel_posts.py
│   │   ├── test_telegram_clarify_buttons.py
│   │   ├── test_telegram_closewait_limits.py
│   │   ├── test_telegram_closewait_windows_live.py
│   │   ├── test_telegram_cold_boot_queue.py
│   │   ├── test_telegram_conflict.py
│   │   ├── test_telegram_connect.py
│   │   ├── test_telegram_documents.py
│   │   ├── test_telegram_error_redaction.py
│   │   ├── test_telegram_fallback_pool_release.py
│   │   ├── test_telegram_final_delivery.py
│   │   ├── test_telegram_format.py
│   │   ├── test_telegram_forum_commands.py
│   │   ├── test_telegram_group_gating.py
│   │   ├── test_telegram_image_precompress.py
│   │   ├── test_telegram_inbound_warning_owner.py
│   │   ├── test_telegram_ingress_delivery_gap.py
│   │   ├── test_telegram_init_deadline.py
│   │   ├── test_telegram_inline_picker.py
│   │   ├── test_telegram_lazy_install_typehandler.py
│   │   ├── test_telegram_long_command_batching.py
│   │   ├── test_telegram_max_doc_bytes.py
│   │   ├── test_telegram_media_read_timeout.py
│   │   ├── test_telegram_mention_boundaries.py
│   │   ├── test_telegram_mention_context.py
│   │   ├── test_telegram_model_picker.py
│   │   ├── test_telegram_network.py
│   │   ├── test_telegram_network_reconnect.py
│   │   ├── test_telegram_noise_filter.py
│   │   ├── test_telegram_overflow_partial.py
│   │   ├── test_telegram_pending_update_probe.py
│   │   ├── test_telegram_photo_interrupts.py
│   │   ├── test_telegram_polling_health_confirmation.py
│   │   ├── test_telegram_polling_progress.py
│   │   ├── test_telegram_polling_stall_watchdog.py
│   │   ├── test_telegram_prune_stale_topic_binding.py
│   │   ├── test_telegram_reactions.py
│   │   ├── test_telegram_reply_mode.py
│   │   ├── test_telegram_reply_quote.py
│   │   ├── test_telegram_rich_messages.py
│   │   ├── test_telegram_rich_newlines.py
│   │   ├── test_telegram_send_draft_format.py
│   │   ├── test_telegram_send_path_health.py
│   │   ├── test_telegram_send_reconnect_wait.py
│   │   ├── test_telegram_shared_outbound_budget.py
│   │   ├── test_telegram_slash_confirm.py
│   │   ├── test_telegram_split_send_flood.py
│   │   ├── test_telegram_start_polling_timeout.py
│   │   ├── test_telegram_status_indicator.py
│   │   ├── test_telegram_status_update.py
│   │   ├── test_telegram_text_batch_perf.py
│   │   ├── test_telegram_text_batching.py
│   │   ├── test_telegram_text_link_expansion.py
│   │   ├── test_telegram_thread_fallback.py
│   │   ├── test_telegram_topic_mode.py
│   │   ├── test_telegram_topic_profile_isolation.py
│   │   ├── test_telegram_topic_profile_routing.py
│   │   ├── test_telegram_typing_backoff.py
│   │   ├── test_telegram_typing_retrigger.py
│   │   ├── test_telegram_username_chat_id.py
│   │   ├── test_telegram_video_metadata.py
│   │   ├── test_telegram_voice_caption_markdown.py
│   │   ├── test_telegram_voice_duration.py
│   │   ├── test_telegram_voice_v0_regressions.py
│   │   ├── test_telegram_webhook_secret.py
│   │   ├── test_text_batch_delay_defaults.py
│   │   ├── test_text_batch_flush_invariants.py
│   │   ├── test_text_batching.py
│   │   ├── test_thread_tracker_mark_off_loop.py
│   │   ├── test_timestamp_sidecar_replay.py
│   │   ├── test_tini_shim.py
│   │   ├── test_title_command.py
│   │   ├── test_tool_log_mode.py
│   │   ├── test_tool_response_drop_recovery.py
│   │   ├── test_transcript_offset.py
│   │   ├── test_transcript_read_failure.py
│   │   ├── test_transient_failure_transcript.py
│   │   ├── test_tts_media_routing.py
│   │   ├── test_tui_approval_redaction.py
│   │   ├── test_tui_slash_worker_path.py
│   │   ├── test_turn_context.py
│   │   ├── test_turn_lease.py
│   │   ├── test_turn_pool_unbounded.py
│   │   ├── test_turn_request_overrides.py
│   │   ├── test_typing_indicator_toggle.py
│   │   ├── test_unauthorized_dm_behavior.py
│   │   ├── test_unauthorized_sender_notices.py
│   │   ├── test_unavailable_skill_hint.py
│   │   ├── test_undo_rewind_session.py
│   │   ├── test_unknown_command.py
│   │   ├── test_update_command.py
│   │   ├── test_update_cron_drain.py
│   │   ├── test_update_streaming.py
│   │   ├── test_usage_command.py
│   │   ├── test_verbose_command.py
│   │   ├── test_video_context_note.py
│   │   ├── test_vision_memory_leak.py
│   │   ├── test_vision_preprocess.py
│   │   ├── test_voice_command.py
│   │   ├── test_voice_mode_platform_isolation.py
│   │   ├── test_voice_transcode.py
│   │   ├── test_wake_delivery.py
│   │   ├── test_warning_delivery_real_producers.py
│   │   ├── test_warning_emission_boundary.py
│   │   ├── test_warning_notification_contracts.py
│   │   ├── test_warning_notifications.py
│   │   ├── test_warning_notifications_transport.py
│   │   ├── test_warning_render_boundary.py
│   │   ├── test_warning_wiring_conservation.py
│   │   ├── test_watchdog_review.py
│   │   ├── test_weak_credential_guard.py
│   │   ├── test_webhook_adapter.py
│   │   ├── test_webhook_coalescing.py
│   │   ├── test_webhook_cron_trigger.py
│   │   ├── test_webhook_deliver_only.py
│   │   ├── test_webhook_dynamic_routes.py
│   │   ├── test_webhook_filter_interpreter.py
│   │   ├── test_webhook_integration.py
│   │   ├── test_webhook_offloop_delivery.py
│   │   ├── test_webhook_profile_egress.py
│   │   ├── test_webhook_route_toolsets.py
│   │   ├── test_webhook_session_close.py
│   │   ├── test_webhook_signature_rate_limit.py
│   │   ├── test_wecom.py
│   │   ├── test_wecom_callback.py
│   │   ├── test_wecom_double_send.py
│   │   ├── test_wecom_per_turn.py
│   │   ├── test_wecom_stream_dup_fix.py
│   │   ├── test_weixin.py
│   │   ├── test_weixin_secret_scope.py
│   │   ├── test_weixin_typing.py
│   │   ├── test_weixin_voice_warning_policy.py
│   │   ├── test_whatsapp_allowlist_lid_resolution.py
│   │   ├── test_whatsapp_bridge_dir_resolution.py
│   │   ├── test_whatsapp_bridge_pidfile.py
│   │   ├── test_whatsapp_cloud.py
│   │   ├── test_whatsapp_cloud_allowed_users.py
│   │   ├── test_whatsapp_connect.py
│   │   ├── test_whatsapp_formatting.py
│   │   ├── test_whatsapp_from_owner.py
│   │   ├── test_whatsapp_group_allowlist_env.py
│   │   ├── test_whatsapp_group_gating.py
│   │   ├── test_whatsapp_identity.py
│   │   ├── test_whatsapp_media_path_profile.py
│   │   ├── test_whatsapp_multiplex_secret_scope.py
│   │   ├── test_whatsapp_native_delivery.py
│   │   ├── test_whatsapp_reply_prefix.py
│   │   ├── test_whatsapp_stale_bridge.py
│   │   ├── test_whatsapp_text_batching.py
│   │   ├── test_whatsapp_to_jid.py
│   │   ├── test_windows_venv_import_guard.py
│   │   ├── test_ws_auth_retry.py
│   │   ├── test_ws_auth_retry_verifier_probe.py
│   │   ├── test_ws_dial_happy_eyeballs.py
│   │   ├── test_yolo_command.py
│   │   ├── test_yuanbao_forwarded_heartbeat.py
│   │   ├── test_yuanbao_integration.py
│   │   ├── test_yuanbao_markdown.py
│   │   ├── test_yuanbao_media_ssrf.py
│   │   ├── test_yuanbao_pipeline.py
│   │   ├── test_yuanbao_proto.py
│   │   ├── test_yuanbao_reconnect_set_active.py
│   │   ├── test_yuanbao_secret_scope.py
│   │   └── test_yuanbao_shutdown.py
│   ├── hermes_cli/   # 1448 files, 2 dirs
│   │   ├── fixtures/   # 2 files, 1 dirs
│   │   │   └── plugin_compat_legacy/   # 2 files
│   │   │       ├── __init__.py
│   │   │       └── plugin.yaml
│   │   ├── web_routers/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── test_codex_device_login_transient_retry.py
│   │   ├── __init__.py
│   │   ├── anon_portal.py
│   │   ├── benchmark_session_timeline.py
│   │   ├── conftest.py
│   │   ├── conftest_dashboard_auth.py
│   │   ├── plugin_worker_support.py
│   │   ├── test_active_session_exclusivity.py
│   │   ├── test_active_sessions.py
│   │   ├── test_actual_provider.py
│   │   ├── test_agent_env_advertisement.py
│   │   ├── test_agent_import.py
│   │   ├── test_agent_plugins.py
│   │   ├── test_aggregator_overlap_twin_upstream.py
│   │   ├── test_ai_gateway_models.py
│   │   ├── test_alibaba_coding_plan_cn_provider_listing.py
│   │   ├── test_anon_auth_core.py
│   │   ├── test_anon_desktop_signin.py
│   │   ├── test_anon_failure_modes.py
│   │   ├── test_anon_first_notice.py
│   │   ├── test_anon_picker.py
│   │   ├── test_anon_sign_in_flow.py
│   │   ├── test_anon_surfaces.py
│   │   ├── test_anon_upgrade.py
│   │   ├── test_anthropic_model_flow_stale_oauth.py
│   │   ├── test_anthropic_models_pagination.py
│   │   ├── test_anthropic_oauth_flow.py
│   │   ├── test_anthropic_oauth_routes_to_messages_api.py
│   │   ├── test_anthropic_picker_curated.py
│   │   ├── test_anthropic_pool_model_discovery.py
│   │   ├── test_anthropic_provider_persistence.py
│   │   ├── test_api_key_providers.py
│   │   ├── test_api_mode_aliases.py
│   │   ├── test_apply_model_switch_result_context.py
│   │   ├── test_apply_profile_override.py
│   │   ├── test_approval_transport.py
│   │   ├── test_approvals_command.py
│   │   ├── test_approvals_suggest.py
│   │   ├── test_approvals_test.py
│   │   ├── test_arcee_provider.py
│   │   ├── test_archive_safe.py
│   │   ├── test_argparse_flag_propagation.py
│   │   ├── test_at_context_completion_filter.py
│   │   ├── test_atomic_json_write.py
│   │   ├── test_atomic_yaml_write.py
│   │   ├── test_attachments.py
│   │   ├── test_audio_playback_guard.py
│   │   ├── test_audio_router_scope.py
│   │   ├── test_auth_codex_bounded_body.py
│   │   ├── test_auth_codex_browser_login.py
│   │   ├── test_auth_codex_provider.py
│   │   ├── test_auth_codex_quota_probe.py
│   │   ├── test_auth_codex_self_heal.py
│   │   ├── test_auth_commands.py
│   │   ├── test_auth_key_prefix_skip.py
│   │   ├── test_auth_lock_timeout_diagnosis.py
│   │   ├── test_auth_model_key_env.py
│   │   ├── test_auth_nous_provider.py
│   │   ├── test_auth_placeholder_rejection.py
│   │   ├── test_auth_pool_operations.py
│   │   ├── test_auth_profile_fallback.py
│   │   ├── test_auth_provider_gate.py
│   │   ├── test_auth_provider_scope.py
│   │   ├── test_auth_qwen_provider.py
│   │   ├── test_auth_store_read_failure.py
│   │   ├── test_auth_store_windows_encoding.py
│   │   ├── test_auth_toctou_file_modes.py
│   │   ├── test_auth_xai_oauth_provider.py
│   │   ├── test_authenticated_providers_exhausted_pool.py
│   │   ├── test_aux_assignment_reasoning_effort.py
│   │   ├── test_aux_config.py
│   │   ├── test_aux_picker_inventory.py
│   │   ├── test_azure_detect.py
│   │   ├── test_azure_foundry_entra.py
│   │   ├── test_backend_retirement.py
│   │   ├── test_backup.py
│   │   ├── test_backup_all_profiles.py
│   │   ├── test_backup_import_deleted_holder.py
│   │   ├── test_backup_path_errors.py
│   │   ├── test_backup_preflight.py
│   │   ├── test_backup_stability.py
│   │   ├── test_backup_zip_serialization.py
│   │   ├── test_bang_shell_mode.py
│   │   ├── test_banner.py
│   │   ├── test_banner_distribution_label.py
│   │   ├── test_banner_release_channel.py
│   │   ├── test_banner_skills.py
│   │   ├── test_banner_skills_width.py
│   │   ├── test_base_url_host_identity.py
│   │   ├── test_bedrock_mantle_key_env.py
│   │   ├── test_bedrock_model_picker.py
│   │   ├── test_bedrock_region_scoped_picker.py
│   │   ├── test_billing_portal_url.py
│   │   ├── test_billing_scope_stepup.py
│   │   ├── test_billing_summary.py
│   │   ├── test_boot_bootstrap.py
│   │   ├── test_boot_convergence.py
│   │   ├── test_boot_preset_staleness.py
│   │   ├── test_boot_wiring.py
│   │   ├── test_bot_desktop_screen_status.py
│   │   ├── test_bot_desktop_screen_stop.py
│   │   ├── test_bounded_probe_run.py
│   │   ├── test_bracketed_paste_timeout.py
│   │   ├── test_branch_command.py
│   │   ├── test_browser_connect_default_chromium.py
│   │   ├── test_browser_connect_dual_stack.py
│   │   ├── test_browser_connect_media_permissions.py
│   │   ├── test_browser_connect_real_profile_snapshot_errors.py
│   │   ├── test_browser_runtime.py
│   │   ├── test_bundled_desktop_launch.py
│   │   ├── test_bundles.py
│   │   ├── test_busy_input_mode_command.py
│   │   ├── test_busy_policy_invariants.py
│   │   ├── test_bytecode_sweep.py
│   │   ├── test_cached_fetch_api_models.py
│   │   ├── test_canonical_custom_identity.py
│   │   ├── test_catalog_json.py
│   │   ├── test_catalog_variants.py
│   │   ├── test_chat_c_fail_loudly.py
│   │   ├── test_chat_catalog_excludes_generation_models.py
│   │   ├── test_chat_q_exit_clear.py
│   │   ├── test_chat_query_file.py
│   │   ├── test_chat_skills_flag.py
│   │   ├── test_chat_turn_streaming_tts_arming.py
│   │   ├── test_checkout_mutation_guards.py
│   │   ├── test_checkpoints_clear_legacy.py
│   │   ├── test_checkpoints_prune.py
│   │   ├── test_claude_code_account_connection.py
│   │   ├── test_claw.py
│   │   ├── test_clear_stale_base_url.py
│   │   ├── test_cli_active_session_limit.py
│   │   ├── test_cli_approval_ui.py
│   │   ├── test_cli_async_delegation_delivery.py
│   │   ├── test_cli_background_busy_path.py
│   │   ├── test_cli_background_status_indicator.py
│   │   ├── test_cli_billing_i18n.py
│   │   ├── test_cli_binary_aliases.py
│   │   ├── test_cli_bracketed_paste_sanitizer.py
│   │   ├── test_cli_browser_connect.py
│   │   ├── test_cli_clarify_batch.py
│   │   ├── test_cli_cmd_backspace.py
│   │   ├── test_cli_codex_context_reference.py
│   │   ├── test_cli_command_messages.py
│   │   ├── test_cli_context_warning.py
│   │   ├── test_cli_copy_command.py
│   │   ├── test_cli_custom_provider_vision.py
│   │   ├── test_cli_delegate_background_notice.py
│   │   ├── test_cli_extension_hooks.py
│   │   ├── test_cli_external_editor.py
│   │   ├── test_cli_fallback_chain_hot_reload.py
│   │   ├── test_cli_file_drop.py
│   │   ├── test_cli_first_run_setup.py
│   │   ├── test_cli_footer_split.py
│   │   ├── test_cli_force_redraw.py
│   │   ├── test_cli_goal_interrupt.py
│   │   ├── test_cli_goal_kick_prompt.py
│   │   ├── test_cli_goal_parked_resume.py
│   │   ├── test_cli_image_command.py
│   │   ├── test_cli_import_without_patch_stdout.py
│   │   ├── test_cli_info_i18n.py
│   │   ├── test_cli_init.py
│   │   ├── test_cli_insights_command.py
│   │   ├── test_cli_interrupt_ack_race.py
│   │   ├── test_cli_interrupt_drain_regression.py
│   │   ├── test_cli_interrupt_subagent.py
│   │   ├── test_cli_light_mode.py
│   │   ├── test_cli_loading_indicator.py
│   │   ├── test_cli_manual_compress.py
│   │   ├── test_cli_markdown_rendering.py
│   │   ├── test_cli_mcp_config_watch.py
│   │   ├── test_cli_model_once.py
│   │   ├── test_cli_model_switch_i18n.py
│   │   ├── test_cli_new_session.py
│   │   ├── test_cli_output.py
│   │   ├── test_cli_partial_update_hint.py
│   │   ├── test_cli_pet_pane.py
│   │   ├── test_cli_prefix_matching.py
│   │   ├── test_cli_preloaded_skills.py
│   │   ├── test_cli_provider_resolution.py
│   │   ├── test_cli_queue_paste.py
│   │   ├── test_cli_quiet_stdout_leak.py
│   │   ├── test_cli_reload_skills.py
│   │   ├── test_cli_resume_command.py
│   │   ├── test_cli_retire_agent.py
│   │   ├── test_cli_retry.py
│   │   ├── test_cli_save_config_value.py
│   │   ├── test_cli_secret_capture.py
│   │   ├── test_cli_session_store_shared_registry.py
│   │   ├── test_cli_shift_enter_newline.py
│   │   ├── test_cli_shutdown_memory_messages.py
│   │   ├── test_cli_skin_integration.py
│   │   ├── test_cli_startup_maintenance_off_main_thread.py
│   │   ├── test_cli_startup_model_cost_guard.py
│   │   ├── test_cli_status_bar.py
│   │   ├── test_cli_status_bar_goal.py
│   │   ├── test_cli_status_command.py
│   │   ├── test_cli_steer_busy_path.py
│   │   ├── test_cli_terminal_response_sanitizer.py
│   │   ├── test_cli_terminal_shortcuts.py
│   │   ├── test_cli_tools_command.py
│   │   ├── test_cli_tui_i18n_lazy_labels.py
│   │   ├── test_cli_user_message_preview.py
│   │   ├── test_cli_yolo_resume_persistence.py
│   │   ├── test_cli_yolo_toggle.py
│   │   ├── test_clipboard_text_write.py
│   │   ├── test_cmd_uninstall.py
│   │   ├── test_cmd_update.py
│   │   ├── test_cmd_update_docker.py
│   │   ├── test_coalesce_session_args.py
│   │   ├── test_code_skew.py
│   │   ├── test_codex_cli_model_picker.py
│   │   ├── test_codex_credential_host_binding.py
│   │   ├── test_codex_device_login_ssl_hint.py
│   │   ├── test_codex_device_login_transient_retry.py
│   │   ├── test_codex_models.py
│   │   ├── test_codex_relogin_copy_names_profile.py
│   │   ├── test_codex_runtime_plugin_migration.py
│   │   ├── test_codex_runtime_switch.py
│   │   ├── test_codex_token_writethrough.py
│   │   ├── test_command_palette.py
│   │   ├── test_commands.py
│   │   ├── test_commands_execute.py
│   │   ├── test_commit_build_cli.py
│   │   ├── test_commit_build_updates.py
│   │   ├── test_completer_config_reads.py
│   │   ├── test_completion.py
│   │   ├── test_completion_backlog.py
│   │   ├── test_compress_flags.py
│   │   ├── test_compress_here.py
│   │   ├── test_computer_use_cli.py
│   │   ├── test_computer_use_screen_install.py
│   │   ├── test_config.py
│   │   ├── test_config_backups.py
│   │   ├── test_config_cache_signature.py
│   │   ├── test_config_check_diagnostics.py
│   │   ├── test_config_display_language.py
│   │   ├── test_config_dotted_key_names.py
│   │   ├── test_config_edit_seed.py
│   │   ├── test_config_effective.py
│   │   ├── test_config_env_expansion.py
│   │   ├── test_config_env_ref_parity.py
│   │   ├── test_config_env_refs.py
│   │   ├── test_config_guard_surfaces.py
│   │   ├── test_config_lkg_backup.py
│   │   ├── test_config_loader_e2e.py
│   │   ├── test_config_lock_free_cache_hit.py
│   │   ├── test_config_migration_45_connections.py
│   │   ├── test_config_migration_48_sandbox_image.py
│   │   ├── test_config_migration_49_vercel_image.py
│   │   ├── test_config_migration_nested_guards.py
│   │   ├── test_config_platform_env_routing.py
│   │   ├── test_config_provider_id_string.py
│   │   ├── test_config_read_guard.py
│   │   ├── test_config_rmw_lock.py
│   │   ├── test_config_save_integrity.py
│   │   ├── test_config_set_coercion.py
│   │   ├── test_config_set_list_values.py
│   │   ├── test_config_set_platforms_redirect.py
│   │   ├── test_config_unversioned_migration.py
│   │   ├── test_config_validation.py
│   │   ├── test_config_yaml_comment_preservation.py
│   │   ├── test_configured_builtin_models.py
│   │   ├── test_console_engine.py
│   │   ├── test_container_aware_cli.py
│   │   ├── test_container_boot.py
│   │   ├── test_context_cache_switch_guard.py
│   │   ├── test_context_policy.py
│   │   ├── test_context_switch_guard.py
│   │   ├── test_copilot_auth.py
│   │   ├── test_copilot_catalog_oauth_fallback.py
│   │   ├── test_copilot_context.py
│   │   ├── test_copilot_custom_model_ids.py
│   │   ├── test_copilot_in_model_list.py
│   │   ├── test_copilot_model_api_mode.py
│   │   ├── test_copilot_runtime_api_mode.py
│   │   ├── test_copilot_token_exchange.py
│   │   ├── test_cpr_local_leak.py
│   │   ├── test_cprint_bg_thread.py
│   │   ├── test_credential_lifecycle.py
│   │   ├── test_credential_pool_off_loop.py
│   │   ├── test_cron.py
│   │   ├── test_cron_dashboard_off_loop.py
│   │   ├── test_cron_delivery_targets_scope.py
│   │   ├── test_cron_dispatch_visibility.py
│   │   ├── test_cron_fire_dashboard.py
│   │   ├── test_cron_parser_builder.py
│   │   ├── test_cron_run_scheduler_ownership.py
│   │   ├── test_cron_satellite_diagnostics.py
│   │   ├── test_cron_status_next_run.py
│   │   ├── test_cron_status_profile_isolation.py
│   │   ├── test_cross_profile_kill_refusal.py
│   │   ├── test_ctrl_enter_newline.py
│   │   ├── test_ctrlg_editor_submit.py
│   │   ├── test_curator_archive_prune.py
│   │   ├── test_curator_pin_unmanaged.py
│   │   ├── test_curator_pin_visibility.py
│   │   ├── test_curator_recent_run_notice.py
│   │   ├── test_curator_run.py
│   │   ├── test_curator_status.py
│   │   ├── test_curator_usage.py
│   │   ├── test_curses_arrow_keys.py
│   │   ├── test_curses_radiolist_viewport.py
│   │   ├── test_curses_ui_fuzzy_rank.py
│   │   ├── test_curses_ui_search.py
│   │   ├── test_custom_opencode_family_runtime.py
│   │   ├── test_custom_provider_context_feedback.py
│   │   ├── test_custom_provider_context_length.py
│   │   ├── test_custom_provider_extra_headers.py
│   │   ├── test_custom_provider_identity.py
│   │   ├── test_custom_provider_key_env_scope.py
│   │   ├── test_custom_provider_model_switch.py
│   │   ├── test_custom_provider_normalize_no_mutate.py
│   │   ├── test_custom_provider_tls.py
│   │   ├── test_dashboard_admin_endpoints.py
│   │   ├── test_dashboard_auth_401_reauth.py
│   │   ├── test_dashboard_auth_audit.py
│   │   ├── test_dashboard_auth_cookies.py
│   │   ├── test_dashboard_auth_gate.py
│   │   ├── test_dashboard_auth_middleware.py
│   │   ├── test_dashboard_auth_native_flow.py
│   │   ├── test_dashboard_auth_password_login.py
│   │   ├── test_dashboard_auth_plugin_hook.py
│   │   ├── test_dashboard_auth_prefix.py
│   │   ├── test_dashboard_auth_status_endpoint.py
│   │   ├── test_dashboard_auth_ws_auth.py
│   │   ├── test_dashboard_auth_ws_tickets.py
│   │   ├── test_dashboard_basic_auth_plugin_enable.py
│   │   ├── test_dashboard_initial_profile_bootstrap.py
│   │   ├── test_dashboard_lifecycle_flags.py
│   │   ├── test_dashboard_oauth_endpoints_server_gate.py
│   │   ├── test_dashboard_param_clamps.py
│   │   ├── test_dashboard_plugin_routes_secret_scope.py
│   │   ├── test_dashboard_procs_kill_grace.py
│   │   ├── test_dashboard_register.py
│   │   ├── test_dashboard_stop_spare_caller.py
│   │   ├── test_dashboard_system_gateway_elevation.py
│   │   ├── test_dashboard_token_auth.py
│   │   ├── test_dashboard_tui_backcompat.py
│   │   ├── test_dashboard_unified_launch.py
│   │   ├── test_dashboard_web_dist_validation.py
│   │   ├── test_data_dir_suffix.py
│   │   ├── test_data_uninstall.py
│   │   ├── test_data_uninstall_holders.py
│   │   ├── test_debug.py
│   │   ├── test_debug_share_update_logs.py
│   │   ├── test_default_interface_resolution.py
│   │   ├── test_deferred_platform_client_tools.py
│   │   ├── test_deleted_profile_tombstone.py
│   │   ├── test_deprecated_cwd_warning.py
│   │   ├── test_desktop_build_git_windows.py
│   │   ├── test_desktop_build_lock.py
│   │   ├── test_desktop_console.py
│   │   ├── test_desktop_cron_ticker_gateway_standdown.py
│   │   ├── test_desktop_cron_ticker_profiles.py
│   │   ├── test_desktop_esbuild_ignore_scripts.py
│   │   ├── test_desktop_exe_integrity.py
│   │   ├── test_desktop_install_after_update.py
│   │   ├── test_desktop_lifecycle_windows_live.py
│   │   ├── test_desktop_local_flag.py
│   │   ├── test_desktop_native_deps_stale.py
│   │   ├── test_desktop_profile_launch.py
│   │   ├── test_desktop_repo_discovery_config.py
│   │   ├── test_desktop_slash_registry.py
│   │   ├── test_desktop_socket_tmpdir.py
│   │   ├── test_desktop_source_build.py
│   │   ├── test_desktop_startup_cost.py
│   │   ├── test_desktop_swap_file_lock_retry.py
│   │   ├── test_desktop_update_verify.py
│   │   ├── test_desktop_wsl_gpu.py
│   │   ├── test_destructive_slash_confirm.py
│   │   ├── test_destructive_slash_confirm_gate.py
│   │   ├── test_destructive_slash_inline_skip_e2e.py
│   │   ├── test_detect_api_mode_for_url.py
│   │   ├── test_determine_api_mode_hostname.py
│   │   ├── test_device_poll_waf_backoff.py
│   │   ├── test_diagnostics_upload.py
│   │   ├── test_diff_command.py
│   │   ├── test_dingtalk_auth.py
│   │   ├── test_discard_lockfile_churn.py
│   │   ├── test_discord_skill_clamp_warning.py
│   │   ├── test_display_ws_drop_keeps_lease.py
│   │   ├── test_display_ws_ticket.py
│   │   ├── test_doctor.py
│   │   ├── test_doctor_audit_remedy.py
│   │   ├── test_doctor_azure_foundry_probe.py
│   │   ├── test_doctor_cache_hogs.py
│   │   ├── test_doctor_channel_hygiene.py
│   │   ├── test_doctor_command_install.py
│   │   ├── test_doctor_dedicated_provider_skip.py
│   │   ├── test_doctor_exit_status.py
│   │   ├── test_doctor_github_token_probe.py
│   │   ├── test_doctor_ipv6_probe.py
│   │   ├── test_doctor_journal_modes.py
│   │   ├── test_doctor_legacy_checkout.py
│   │   ├── test_doctor_live.py
│   │   ├── test_doctor_pm_store_probe.py
│   │   ├── test_doctor_relay_plugins.py
│   │   ├── test_doctor_structural_corruption.py
│   │   ├── test_doctor_terminal_backends.py
│   │   ├── test_doctor_update_provenance.py
│   │   ├── test_doctor_wal_checkpoint_guard.py
│   │   ├── test_doctor_wal_holder_guard.py
│   │   ├── test_doctor_web_dashboard_import.py
│   │   ├── test_dump_env_visibility.py
│   │   ├── test_dump_gateway_status.py
│   │   ├── test_dump_git_commit.py
│   │   ├── test_dump_terminal_backend.py
│   │   ├── test_early_recovery.py
│   │   ├── test_empty_session_hygiene.py
│   │   ├── test_enable_no_capabilities.py
│   │   ├── test_ensure_acp_launcher.py
│   │   ├── test_ensure_gateway_service.py
│   │   ├── test_ensure_hermes_home_memo.py
│   │   ├── test_ensure_hermes_home_uid.py
│   │   ├── test_ensure_utf8_locale.py
│   │   ├── test_ensure_windows_bin_launchers.py
│   │   ├── test_env_custom_keys.py
│   │   ├── test_env_deprecation_truthtable.py
│   │   ├── test_env_export_line_lifecycle.py
│   │   ├── test_env_export_prefix.py
│   │   ├── test_env_load_cache.py
│   │   ├── test_env_loader.py
│   │   ├── test_env_loader_op_bootstrap.py
│   │   ├── test_env_loader_self_reference.py
│   │   ├── test_env_sanitize_on_load.py
│   │   ├── test_exit_delete_session.py
│   │   ├── test_exit_summary_resume_hint.py
│   │   ├── test_exit_watchdog_signal_arm.py
│   │   ├── test_external_process_auth_status.py
│   │   ├── test_external_process_provider_seam.py
│   │   ├── test_fallback_cmd.py
│   │   ├── test_fallback_config.py
│   │   ├── test_fast_command.py
│   │   ├── test_fast_serve_launch.py
│   │   ├── test_feed_providers.py
│   │   ├── test_feeds.py
│   │   ├── test_feeds_cron.py
│   │   ├── test_finite_chat_delegation.py
│   │   ├── test_fireworks_provider.py
│   │   ├── test_fleet_config_migration_windows_live.py
│   │   ├── test_fleet_matrix_down_state.py
│   │   ├── test_fleet_matrix_self_restart_pending.py
│   │   ├── test_focus_view.py
│   │   ├── test_foreign_sessions.py
│   │   ├── test_foreign_sessions_browser.py
│   │   ├── test_fts_optimize_notice.py
│   │   ├── test_gateway.py
│   │   ├── test_gateway_enroll_multiplex_warning.py
│   │   ├── test_gateway_external_supervisor.py
│   │   ├── test_gateway_foreign_xdg_runtime.py
│   │   ├── test_gateway_host_verbs.py
│   │   ├── test_gateway_job_teardown_live.py
│   │   ├── test_gateway_linger.py
│   │   ├── test_gateway_migrate_compensator_resume.py
│   │   ├── test_gateway_migrate_converged_host.py
│   │   ├── test_gateway_migrate_multiplex.py
│   │   ├── test_gateway_multiplex_lifecycle.py
│   │   ├── test_gateway_multiplex_mode.py
│   │   ├── test_gateway_multiplex_refusal.py
│   │   ├── test_gateway_multiplex_s6.py
│   │   ├── test_gateway_multiplex_served_record.py
│   │   ├── test_gateway_multiplex_status.py
│   │   ├── test_gateway_no_new_standalone_profile.py
│   │   ├── test_gateway_platform_gating.py
│   │   ├── test_gateway_proc_fallback.py
│   │   ├── test_gateway_restart_external_supervisor.py
│   │   ├── test_gateway_restart_loop.py
│   │   ├── test_gateway_restart_no_unit_linger.py
│   │   ├── test_gateway_restart_watcher_bare_python.py
│   │   ├── test_gateway_run_hard_exit.py
│   │   ├── test_gateway_runtime_health.py
│   │   ├── test_gateway_s6_dispatch.py
│   │   ├── test_gateway_scan_home_identity.py
│   │   ├── test_gateway_scm_feature_removed.py
│   │   ├── test_gateway_served_guard_ownership.py
│   │   ├── test_gateway_service.py
│   │   ├── test_gateway_service_paths.py
│   │   ├── test_gateway_start_attestation.py
│   │   ├── test_gateway_unit_paths.py
│   │   ├── test_gateway_unnamed_default_home_verbs.py
│   │   ├── test_gateway_user_bus_adoption.py
│   │   ├── test_gateway_windows.py
│   │   ├── test_gateway_wsl.py
│   │   ├── test_gemini_express_key_probes.py
│   │   ├── test_gemini_free_tier_setup_block.py
│   │   ├── test_gemini_provider.py
│   │   ├── test_get_env_value_scope.py
│   │   ├── test_git_probe_no_lazy_fetch.py
│   │   ├── test_git_probe_tree_kill.py
│   │   ├── test_git_trampoline_windows_live.py
│   │   ├── test_gitlock.py
│   │   ├── test_gitlock_tmp_packs.py
│   │   ├── test_global_auth_store_memo.py
│   │   ├── test_global_switch_persists_base_url_api_mode.py
│   │   ├── test_gmi_provider.py
│   │   ├── test_goal_dispatch.py
│   │   ├── test_goal_gates.py
│   │   ├── test_goal_judge_delegations.py
│   │   ├── test_goal_judge_timeout_config.py
│   │   ├── test_goal_registry.py
│   │   ├── test_goals.py
│   │   ├── test_goals_db_bootstrap_off_loop.py
│   │   ├── test_goals_router.py
│   │   ├── test_gpt56_registration.py
│   │   ├── test_gpt6_tiers_registration.py
│   │   ├── test_graphical_browser_detection.py
│   │   ├── test_gui_command.py
│   │   ├── test_gui_uninstall.py
│   │   ├── test_gui_uninstall_retention.py
│   │   ├── test_handoff_cleanup_race.py
│   │   ├── test_handoff_slow_dispatch_timeout.py
│   │   ├── test_hatch_prompt_thread_safety.py
│   │   ├── test_heartbeat.py
│   │   ├── test_hf_browse.py
│   │   ├── test_history_commentary_display.py
│   │   ├── test_home_directory_diagnostics.py
│   │   ├── test_home_init_soul_symlink.py
│   │   ├── test_hooks_cli.py
│   │   ├── test_ignore_user_config_flags.py
│   │   ├── test_image_gen_picker.py
│   │   ├── test_imagegen_managed_gateway.py
│   │   ├── test_indicator_command.py
│   │   ├── test_init_command.py
│   │   ├── test_input_sanitize.py
│   │   ├── test_install_bucket_separation.py
│   │   ├── test_install_cua_driver.py
│   │   ├── test_install_identity.py
│   │   ├── test_install_lock_timeout.py
│   │   ├── test_intake.py
│   │   ├── test_interrupt_output_history_regression.py
│   │   ├── test_interrupt_requeue_image_payload.py
│   │   ├── test_inventory.py
│   │   ├── test_inventory_pricing.py
│   │   ├── test_inventory_reasoning_caps.py
│   │   ├── test_iron_proxy_cli.py
│   │   ├── test_isolated_serve_ledger_marker.py
│   │   ├── test_jobs_json_utf8_bom.py
│   │   ├── test_journey_render.py
│   │   ├── test_kanban_aux_affinity.py
│   │   ├── test_kanban_block_classify.py
│   │   ├── test_kanban_block_kinds.py
│   │   ├── test_kanban_blocked_sticky.py
│   │   ├── test_kanban_board_path_priority.py
│   │   ├── test_kanban_board_project.py
│   │   ├── test_kanban_boards.py
│   │   ├── test_kanban_cli.py
│   │   ├── test_kanban_cli_dispatch_passthrough.py
│   │   ├── test_kanban_cli_exit_status.py
│   │   ├── test_kanban_comment_queries.py
│   │   ├── test_kanban_complete_live_claim_guard.py
│   │   ├── test_kanban_core_functionality.py
│   │   ├── test_kanban_count_notify_subs.py
│   │   ├── test_kanban_create_body_file.py
│   │   ├── test_kanban_creator_origin.py
│   │   ├── test_kanban_credential_startup_exit.py
│   │   ├── test_kanban_db.py
│   │   ├── test_kanban_db_init.py
│   │   ├── test_kanban_db_repair.py
│   │   ├── test_kanban_decompose.py
│   │   ├── test_kanban_decompose_db.py
│   │   ├── test_kanban_default_assignee.py
│   │   ├── test_kanban_diagnostics.py
│   │   ├── test_kanban_dispatch_claim_allowlist.py
│   │   ├── test_kanban_dispatch_lock.py
│   │   ├── test_kanban_dispatch_tick_hook.py
│   │   ├── test_kanban_dispatch_unknown_assignee_event.py
│   │   ├── test_kanban_empty_completion.py
│   │   ├── test_kanban_gateway_restart_handoff.py
│   │   ├── test_kanban_gc_retention.py
│   │   ├── test_kanban_goal_judge_affinity.py
│   │   ├── test_kanban_goal_mode.py
│   │   ├── test_kanban_goal_mode_worker_log.py
│   │   ├── test_kanban_graph_identity.py
│   │   ├── test_kanban_host_cap.py
│   │   ├── test_kanban_init_lock_bounded.py
│   │   ├── test_kanban_lifecycle_hooks.py
│   │   ├── test_kanban_list_undecodable_text.py
│   │   ├── test_kanban_memory_guard.py
│   │   ├── test_kanban_notify.py
│   │   ├── test_kanban_parent_reopen_invalidation.py
│   │   ├── test_kanban_per_profile_cap.py
│   │   ├── test_kanban_pr_acceptance.py
│   │   ├── test_kanban_project_link.py
│   │   ├── test_kanban_promote.py
│   │   ├── test_kanban_reclaim_claim_lock_guard.py
│   │   ├── test_kanban_review_lifecycle.py
│   │   ├── test_kanban_review_lifecycle_complete.py
│   │   ├── test_kanban_review_surfaces.py
│   │   ├── test_kanban_specify.py
│   │   ├── test_kanban_specify_db.py
│   │   ├── test_kanban_swarm.py
│   │   ├── test_kanban_task_updated_hook.py
│   │   ├── test_kanban_terminal_worker_reaper.py
│   │   ├── test_kanban_transfer.py
│   │   ├── test_kanban_watch_banner.py
│   │   ├── test_kanban_worker_exit_decode.py
│   │   ├── test_kanban_worker_exit_trailer.py
│   │   ├── test_kanban_worker_image_extraction.py
│   │   ├── test_kanban_worker_lifecycle_hooks.py
│   │   ├── test_kanban_worker_pid_fingerprint.py
│   │   ├── test_kanban_worker_session_source.py
│   │   ├── test_kanban_worker_spawn_toolsets.py
│   │   ├── test_kanban_worker_terminal_cwd.py
│   │   ├── test_kanban_worker_terminal_scope.py
│   │   ├── test_kanban_worktree_isolation.py
│   │   ├── test_kanban_worktree_teardown.py
│   │   ├── test_kanban_worktree_unicode_path.py
│   │   ├── test_kanban_write_guard.py
│   │   ├── test_kanban_write_txn_busy_retry.py
│   │   ├── test_keyed_provider_credential_pool.py
│   │   ├── test_kimi_cn_provider_listing.py
│   │   ├── test_kitty_keypad_parity.py
│   │   ├── test_launchd_install_start_now.py
│   │   ├── test_launchd_plist_guard.py
│   │   ├── test_launchd_refresh_reporting.py
│   │   ├── test_launchd_restart_refresh.py
│   │   ├── test_launcher.py
│   │   ├── test_launcher_runtime_selection.py
│   │   ├── test_lazy_command_exports.py
│   │   ├── test_lazy_secrets_dispatch.py
│   │   ├── test_lazy_secrets_import.py
│   │   ├── test_leads.py
│   │   ├── test_leads_router.py
│   │   ├── test_legacy_launchers_windows_live.py
│   │   ├── test_lifecycle.py
│   │   ├── test_linux_desktop_entry.py
│   │   ├── test_linux_launcher_management.py
│   │   ├── test_linux_ram_probe.py
│   │   ├── test_linux_sandbox_fixup.py
│   │   ├── test_list_picker_providers.py
│   │   ├── test_list_recent_user_messages_handoffs.py
│   │   ├── test_lmstudio_context_policy.py
│   │   ├── test_load_progress.py
│   │   ├── test_local_abandoned_requests.py
│   │   ├── test_local_component_jobs.py
│   │   ├── test_local_context_resolution.py
│   │   ├── test_local_download_jobs.py
│   │   ├── test_local_growth.py
│   │   ├── test_local_job_registry.py
│   │   ├── test_local_launch_budget.py
│   │   ├── test_local_legacy_engine.py
│   │   ├── test_local_legacy_models_dir.py
│   │   ├── test_local_models_activate_rescan.py
│   │   ├── test_local_models_routes.py
│   │   ├── test_local_n1x_pci_identity.py
│   │   ├── test_local_picker_identity.py
│   │   ├── test_local_preset_admission.py
│   │   ├── test_local_provider_alias_parity.py
│   │   ├── test_local_quickstart.py
│   │   ├── test_local_reasoning_default.py
│   │   ├── test_local_recommendation.py
│   │   ├── test_local_recommendation_policy.py
│   │   ├── test_local_residency_admission.py
│   │   ├── test_local_runtime.py
│   │   ├── test_local_runtime_child_env.py
│   │   ├── test_local_runtime_gguf.py
│   │   ├── test_local_runtime_gguf_swa.py
│   │   ├── test_local_runtime_legacy_state.py
│   │   ├── test_local_runtime_load_mode.py
│   │   ├── test_local_runtime_picker_row.py
│   │   ├── test_local_runtime_pm.py
│   │   ├── test_local_runtime_processes.py
│   │   ├── test_local_runtime_recovery.py
│   │   ├── test_local_runtime_updates.py
│   │   ├── test_local_server_lifecycle.py
│   │   ├── test_login_cli_command.py
│   │   ├── test_logs.py
│   │   ├── test_loops.py
│   │   ├── test_macos_fda_guidance.py
│   │   ├── test_macos_tcc_anchor.py
│   │   ├── test_main_model_custom_provider_normalization.py
│   │   ├── test_managed_install_shapes.py
│   │   ├── test_managed_installs.py
│   │   ├── test_managed_scope.py
│   │   ├── test_managed_scope_cli_config.py
│   │   ├── test_managed_scope_config.py
│   │   ├── test_managed_scope_env.py
│   │   ├── test_managed_scope_loaders.py
│   │   ├── test_managed_scope_overlay.py
│   │   ├── test_managed_scope_regression.py
│   │   ├── test_managed_scope_surfacing.py
│   │   ├── test_managed_scope_writeguard.py
│   │   ├── test_managed_vision_capability.py
│   │   ├── test_manual_compress.py
│   │   ├── test_manual_serve_deferral.py
│   │   ├── test_mcp_app_detection.py
│   │   ├── test_mcp_catalog.py
│   │   ├── test_mcp_catalog_discovery.py
│   │   ├── test_mcp_catalog_env_boundary.py
│   │   ├── test_mcp_config.py
│   │   ├── test_mcp_dashboard_oauth.py
│   │   ├── test_mcp_discovery_timing.py
│   │   ├── test_mcp_helper_ledger.py
│   │   ├── test_mcp_login_window.py
│   │   ├── test_mcp_probe_redaction.py
│   │   ├── test_mcp_security.py
│   │   ├── test_mcp_startup.py
│   │   ├── test_mcp_tools_config.py
│   │   ├── test_mem_trim.py
│   │   ├── test_memory_dependency_admission.py
│   │   ├── test_memory_provider_core_sentinels.py
│   │   ├── test_memory_provider_migration.py
│   │   ├── test_memory_setup.py
│   │   ├── test_memory_setup_env_denylist.py
│   │   ├── test_memory_setup_provider_arg.py
│   │   ├── test_memory_status_env_hint.py
│   │   ├── test_meta_prompt_cache.py
│   │   ├── test_migrate_xai.py
│   │   ├── test_minimax_model_validation.py
│   │   ├── test_minimax_oauth.py
│   │   ├── test_moa_command.py
│   │   ├── test_moa_config.py
│   │   ├── test_moa_numeric_config.py
│   │   ├── test_moa_set_models_preserves_extra_keys.py
│   │   ├── test_model_alias_credentials.py
│   │   ├── test_model_assignment_env_key_mirror.py
│   │   ├── test_model_cache_fallback_rows.py
│   │   ├── test_model_cache_parallel_prefetch.py
│   │   ├── test_model_cache_swr.py
│   │   ├── test_model_catalog.py
│   │   ├── test_model_cost_guard.py
│   │   ├── test_model_data_policy_guard.py
│   │   ├── test_model_flow_external_process_setup.py
│   │   ├── test_model_flow_pooled_credentials.py
│   │   ├── test_model_info_probe_timeout.py
│   │   ├── test_model_normalize.py
│   │   ├── test_model_options_read_path_catalogs.py
│   │   ├── test_model_persist_one_shape.py
│   │   ├── test_model_picker_excluded_providers.py
│   │   ├── test_model_picker_expensive_confirm.py
│   │   ├── test_model_picker_filter.py
│   │   ├── test_model_picker_secret_scope.py
│   │   ├── test_model_picker_viewport.py
│   │   ├── test_model_prefix_routing.py
│   │   ├── test_model_provider_persistence.py
│   │   ├── test_model_search.py
│   │   ├── test_model_search_alias_dedup.py
│   │   ├── test_model_selection_guards.py
│   │   ├── test_model_set_secret_copy.py
│   │   ├── test_model_switch_configured_provider_routing.py
│   │   ├── test_model_switch_confirm_thread.py
│   │   ├── test_model_switch_context_display.py
│   │   ├── test_model_switch_copilot_api_mode.py
│   │   ├── test_model_switch_custom_providers.py
│   │   ├── test_model_switch_external_process_alias.py
│   │   ├── test_model_switch_filter_unresolved.py
│   │   ├── test_model_switch_openai_api_mode.py
│   │   ├── test_model_switch_opencode_anthropic.py
│   │   ├── test_model_switch_parsing.py
│   │   ├── test_model_switch_persist_default.py
│   │   ├── test_model_switch_reasoning_flag.py
│   │   ├── test_model_switch_reasoning_reresolve.py
│   │   ├── test_model_switch_user_provider_slug_verbatim.py
│   │   ├── test_model_switch_variant_tags.py
│   │   ├── test_model_validation.py
│   │   ├── test_model_validation_managed_local.py
│   │   ├── test_models.py
│   │   ├── test_models_catalog_late_plugin_provider.py
│   │   ├── test_models_detect_credential_gate.py
│   │   ├── test_models_detect_live_catalog.py
│   │   ├── test_models_detect_vendor_ownership.py
│   │   ├── test_models_dev_preferred_merge.py
│   │   ├── test_models_relay_base_url.py
│   │   ├── test_modify_other_keys_aliases.py
│   │   ├── test_multiplex_cli_cache_scope.py
│   │   ├── test_multiplex_host_topology_reporting.py
│   │   ├── test_nebius_token_factory_provider.py
│   │   ├── test_node_runtime_npm_resolution.py
│   │   ├── test_non_ascii_credential.py
│   │   ├── test_noninteractive_config_guard.py
│   │   ├── test_noninteractive_git.py
│   │   ├── test_normalize_main_model_assignment.py
│   │   ├── test_nous_account.py
│   │   ├── test_nous_anthropic_wire_default.py
│   │   ├── test_nous_auth_keepalive.py
│   │   ├── test_nous_auth_status_cache.py
│   │   ├── test_nous_billing_request.py
│   │   ├── test_nous_hermes_non_agentic.py
│   │   ├── test_nous_inference_url_validation.py
│   │   ├── test_nous_nonproduction_inference_host.py
│   │   ├── test_nous_picker_pricing_cached_only.py
│   │   ├── test_nous_policy_filter.py
│   │   ├── test_nous_policy_surfaces.py
│   │   ├── test_nous_portal_staging_allowlist.py
│   │   ├── test_nous_reasoning_metadata.py
│   │   ├── test_nous_recommendation_disk_cache.py
│   │   ├── test_nous_session_validity.py
│   │   ├── test_nous_subscription.py
│   │   ├── test_npm_engine.py
│   │   ├── test_oauth_status_pool_observation.py
│   │   ├── test_observational_sessiondb_modes.py
│   │   ├── test_official_openai_host.py
│   │   ├── test_old_updater_additional_shims.py
│   │   ├── test_old_updater_main_shims.py
│   │   ├── test_old_updater_shims.py
│   │   ├── test_old_updater_takeover.py
│   │   ├── test_ollama_cloud_auth.py
│   │   ├── test_ollama_cloud_provider.py
│   │   ├── test_oneshot_exit_contract.py
│   │   ├── test_oneshot_fallback.py
│   │   ├── test_oneshot_resume.py
│   │   ├── test_oneshot_resumed_session_persist.py
│   │   ├── test_oneshot_skills.py
│   │   ├── test_oneshot_surrogate.py
│   │   ├── test_oneshot_usage_file.py
│   │   ├── test_openai_codex_model_validation_fallback.py
│   │   ├── test_openai_discovery_endpoint.py
│   │   ├── test_openai_listing_authority.py
│   │   ├── test_openai_picker_curated.py
│   │   ├── test_opencode_go_flat_namespace.py
│   │   ├── test_opencode_go_in_model_list.py
│   │   ├── test_opencode_go_validation_fallback.py
│   │   ├── test_opencode_zen_model_limit.py
│   │   ├── test_openrouter_preset_validation.py
│   │   ├── test_openrouter_reasoning_metadata.py
│   │   ├── test_orphan_desktop_serve_reap.py
│   │   ├── test_overlay_slug_resolution.py
│   │   ├── test_pairing.py
│   │   ├── test_parser_help_home.py
│   │   ├── test_partial_compress.py
│   │   ├── test_passive_update_opt_out.py
│   │   ├── test_path_completion.py
│   │   ├── test_peer_cmd.py
│   │   ├── test_peer_dm_reporting.py
│   │   ├── test_pending_supervisor_recovery.py
│   │   ├── test_personality_none.py
│   │   ├── test_personality_single_owner.py
│   │   ├── test_pet_toggle.py
│   │   ├── test_picker_key_cmd_discovery.py
│   │   ├── test_picker_prewarm.py
│   │   ├── test_pin_kanban_board_env.py
│   │   ├── test_pip_install_detection.py
│   │   ├── test_plan_reconciliation_windows_live.py
│   │   ├── test_platform_actions.py
│   │   ├── test_platform_plugin_env_injection.py
│   │   ├── test_plugin_api_compat.py
│   │   ├── test_plugin_auxiliary_tasks.py
│   │   ├── test_plugin_call_mcp.py
│   │   ├── test_plugin_capabilities.py
│   │   ├── test_plugin_catalog.py
│   │   ├── test_plugin_catalog_known_issues.py
│   │   ├── test_plugin_catalog_presence.py
│   │   ├── test_plugin_cli_registration.py
│   │   ├── test_plugin_config_state_bridge.py
│   │   ├── test_plugin_dependency_consent.py
│   │   ├── test_plugin_dev.py
│   │   ├── test_plugin_doctor_unload.py
│   │   ├── test_plugin_event_bus.py
│   │   ├── test_plugin_events.py
│   │   ├── test_plugin_historic_compat.py
│   │   ├── test_plugin_hook_failure_reporting.py
│   │   ├── test_plugin_install_manifest_version.py
│   │   ├── test_plugin_install_records_concurrent.py
│   │   ├── test_plugin_install_ref.py
│   │   ├── test_plugin_manifest_v2.py
│   │   ├── test_plugin_message_injection.py
│   │   ├── test_plugin_ownership_ledger.py
│   │   ├── test_plugin_packs.py
│   │   ├── test_plugin_private_repo_auth.py
│   │   ├── test_plugin_prompt_sections.py
│   │   ├── test_plugin_provider_picker_admission.py
│   │   ├── test_plugin_provider_picker_residue.py
│   │   ├── test_plugin_runtime_disable_gate.py
│   │   ├── test_plugin_scan_dunder_dirs.py
│   │   ├── test_plugin_scanner_recursion.py
│   │   ├── test_plugin_update_recovery.py
│   │   ├── test_plugin_update_transaction.py
│   │   ├── test_plugin_validate.py
│   │   ├── test_plugin_validate_locales.py
│   │   ├── test_plugin_version_order.py
│   │   ├── test_plugin_worker_lifecycle.py
│   │   ├── test_plugins.py
│   │   ├── test_plugins_admission_setter.py
│   │   ├── test_plugins_cadence.py
│   │   ├── test_plugins_check_updates.py
│   │   ├── test_plugins_cmd.py
│   │   ├── test_plugins_cmd_activation_keys.py
│   │   ├── test_plugins_cmd_catalog.py
│   │   ├── test_plugins_cmd_category_discovery.py
│   │   ├── test_plugins_cmd_enable_disable_nested.py
│   │   ├── test_plugins_cmd_list.py
│   │   ├── test_plugins_cmd_remove_bookkeeping.py
│   │   ├── test_plugins_hub_live_catalog.py
│   │   ├── test_plugins_hub_perf_guard.py
│   │   ├── test_plugins_picker_effective_state.py
│   │   ├── test_plugins_provenance.py
│   │   ├── test_plugins_transcription_registration.py
│   │   ├── test_plugins_tts_registration.py
│   │   ├── test_plugins_update_sync.py
│   │   ├── test_pool_missing_endpoint.py
│   │   ├── test_pooled_served_profile_backend_unscoped.py
│   │   ├── test_post_setup_gating.py
│   │   ├── test_post_update.py
│   │   ├── test_post_update_adoption.py
│   │   ├── test_post_update_expose_cli.py
│   │   ├── test_prd.py
│   │   ├── test_prd_forms.py
│   │   ├── test_prd_pipeline.py
│   │   ├── test_prds_router.py
│   │   ├── test_pre_command_hook.py
│   │   ├── test_prefill_config.py
│   │   ├── test_premium_entitlement.py
│   │   ├── test_prepend_note_to_message.py
│   │   ├── test_pricing_cache_auth_key.py
│   │   ├── test_process_dock.py
│   │   ├── test_process_identity.py
│   │   ├── test_process_identity_canonical_matchers.py
│   │   ├── test_process_notification_display.py
│   │   ├── test_profile_clone_channels.py
│   │   ├── test_profile_credential_collisions.py
│   │   ├── test_profile_delete_log_handlers.py
│   │   ├── test_profile_delete_mcp_log.py
│   │   ├── test_profile_delete_service_name.py
│   │   ├── test_profile_describer.py
│   │   ├── test_profile_display_name.py
│   │   ├── test_profile_distribution.py
│   │   ├── test_profile_export_credentials.py
│   │   ├── test_profile_export_default_path.py
│   │   ├── test_profile_export_special_files.py
│   │   ├── test_profile_identity_purge_cmd.py
│   │   ├── test_profile_install_env_encoding.py
│   │   ├── test_profile_listing_cache.py
│   │   ├── test_profile_pm_portability.py
│   │   ├── test_profile_rename_checkpoints.py
│   │   ├── test_profile_rename_service.py
│   │   ├── test_profile_service_cleanup_scopes.py
│   │   ├── test_profiles.py
│   │   ├── test_profiles_s6_hooks.py
│   │   ├── test_profiles_sidebar_cache.py
│   │   ├── test_profiles_sidebar_failed_load.py
│   │   ├── test_profiles_sidebar_scope.py
│   │   ├── test_project_plugin_rce_bypass.py
│   │   ├── test_projects_cli.py
│   │   ├── test_projects_db.py
│   │   ├── test_prompt_api_key.py
│   │   ├── test_prompt_compose_command.py
│   │   ├── test_prompt_size.py
│   │   ├── test_prompt_stash.py
│   │   ├── test_prompt_stash_cli.py
│   │   ├── test_prompt_text_input_thread_safety.py
│   │   ├── test_provider_auth_seam.py
│   │   ├── test_provider_catalog.py
│   │   ├── test_provider_config_validation.py
│   │   ├── test_provider_groups.py
│   │   ├── test_provider_live_curated_merge.py
│   │   ├── test_provider_parity.py
│   │   ├── test_provider_precedence.py
│   │   ├── test_provider_profile_identity.py
│   │   ├── test_provider_registry_override.py
│   │   ├── test_provider_section3_grouping.py
│   │   ├── test_proxy.py
│   │   ├── test_proxy_off_loop.py
│   │   ├── test_prune_spares_pinned.py
│   │   ├── test_pty_bridge.py
│   │   ├── test_pty_keepalive_ws.py
│   │   ├── test_pty_session.py
│   │   ├── test_quarantine_forensic_logging.py
│   │   ├── test_quarantine_orphan_rescue.py
│   │   ├── test_quick_commands.py
│   │   ├── test_quiet_single_query.py
│   │   ├── test_quiet_turn_author.py
│   │   ├── test_read_raw_config_readonly.py
│   │   ├── test_real_home_tripwire.py
│   │   ├── test_reasoning_caps_disk_cache.py
│   │   ├── test_reasoning_command.py
│   │   ├── test_reasoning_effort_menu.py
│   │   ├── test_reasoning_full_command.py
│   │   ├── test_redact_config_bridge.py
│   │   ├── test_refresh_singleflight.py
│   │   ├── test_regression.py
│   │   ├── test_relaunch.py
│   │   ├── test_relay_plugin_cutover.py
│   │   ├── test_relay_plugin_migrate.py
│   │   ├── test_relay_shared_metrics.py
│   │   ├── test_relay_shared_metrics_runtime.py
│   │   ├── test_release_channels.py
│   │   ├── test_remote_spending_gate_contract.py
│   │   ├── test_resolve_ephemeral_system_prompt.py
│   │   ├── test_resolve_last_session.py
│   │   ├── test_resolve_provider_abbble_default.py
│   │   ├── test_resolve_provider_corrupt_config.py
│   │   ├── test_resolve_provider_custom_endpoint.py
│   │   ├── test_resolve_provider_openrouter_pool.py
│   │   ├── test_resolve_token_memo.py
│   │   ├── test_resolve_turn_limit.py
│   │   ├── test_resource_limits.py
│   │   ├── test_restart_plan_reconciliation.py
│   │   ├── test_restore_own_holder_guard.py
│   │   ├── test_restore_source_integrity.py
│   │   ├── test_resume_display.py
│   │   ├── test_resume_latest_and_in_dir.py
│   │   ├── test_resume_model_restore.py
│   │   ├── test_resume_quiet_stderr.py
│   │   ├── test_retirement_atomicity.py
│   │   ├── test_review_update_runtime.py
│   │   ├── test_router_provider.py
│   │   ├── test_runtime_install_progress.py
│   │   ├── test_runtime_machine_scope.py
│   │   ├── test_runtime_paths.py
│   │   ├── test_runtime_provider_late_binding.py
│   │   ├── test_runtime_provider_resolution.py
│   │   ├── test_runtime_transport_precedence.py
│   │   ├── test_safe_mode.py
│   │   ├── test_sale_pricing.py
│   │   ├── test_sandbox_image_switch.py
│   │   ├── test_save_conversation_location.py
│   │   ├── test_save_transcript_history.py
│   │   ├── test_scan_venv_blockers.py
│   │   ├── test_scroll_list_panel_row_layout.py
│   │   ├── test_secret_prompt.py
│   │   ├── test_secret_source_bootstrap.py
│   │   ├── test_secrets_bitwarden_non_tty.py
│   │   ├── test_secrets_token_rotation.py
│   │   ├── test_security_advisories.py
│   │   ├── test_security_audit.py
│   │   ├── test_security_audit_startup.py
│   │   ├── test_seeded_interactive_query.py
│   │   ├── test_send_cmd.py
│   │   ├── test_serve_command.py
│   │   ├── test_serve_host_attach.py
│   │   ├── test_serve_mcp_discovery_after_bind.py
│   │   ├── test_serve_parent_watchdog.py
│   │   ├── test_serve_parent_watchdog_live_macos.py
│   │   ├── test_serve_port_in_use.py
│   │   ├── test_serve_runtime_inventory.py
│   │   ├── test_serve_skill_maintenance.py
│   │   ├── test_serve_windows_loop_factory.py
│   │   ├── test_served_profile_mirror_platforms.py
│   │   ├── test_service_manager.py
│   │   ├── test_session_boundary_hooks.py
│   │   ├── test_session_browse.py
│   │   ├── test_session_detail_malformed_db.py
│   │   ├── test_session_dock.py
│   │   ├── test_session_export.py
│   │   ├── test_session_export_batch.py
│   │   ├── test_session_export_html.py
│   │   ├── test_session_export_html_escape.py
│   │   ├── test_session_export_md.py
│   │   ├── test_session_filters.py
│   │   ├── test_session_handoff.py
│   │   ├── test_session_list_reader_disposable.py
│   │   ├── test_session_listing.py
│   │   ├── test_session_message_page_owner.py
│   │   ├── test_session_messages_inline_images.py
│   │   ├── test_session_owner_backfill.py
│   │   ├── test_session_recap.py
│   │   ├── test_session_recovery.py
│   │   ├── test_session_recovery_lost_and_found.py
│   │   ├── test_session_recovery_model_config.py
│   │   ├── test_session_recovery_timestamps.py
│   │   ├── test_session_save.py
│   │   ├── test_session_schema_history.py
│   │   ├── test_session_search_context_batch.py
│   │   ├── test_session_skill_previews.py
│   │   ├── test_session_switch_mid_turn_guard.py
│   │   ├── test_session_system_prompt_dedup.py
│   │   ├── test_session_timeline.py
│   │   ├── test_session_vacuum_config.py
│   │   ├── test_sessions_delete.py
│   │   ├── test_sessions_error_exit_codes.py
│   │   ├── test_sessions_export_md_cli.py
│   │   ├── test_sessions_export_output_dir.py
│   │   ├── test_sessions_held_store_gate.py
│   │   ├── test_sessions_list_truncation.py
│   │   ├── test_sessions_pin.py
│   │   ├── test_sessions_repair_check_only_exit.py
│   │   ├── test_sessions_repair_profiles.py
│   │   ├── test_sessions_repair_prompts.py
│   │   ├── test_sessions_rest_scaffold_notices.py
│   │   ├── test_sessions_set_journal_mode.py
│   │   ├── test_sessions_size_delta_label.py
│   │   ├── test_set_config_value.py
│   │   ├── test_settings_only_provider_block_validation.py
│   │   ├── test_setup.py
│   │   ├── test_setup_agent_settings.py
│   │   ├── test_setup_blank_slate.py
│   │   ├── test_setup_hermes_script.py
│   │   ├── test_setup_hidden_env.py
│   │   ├── test_setup_irc.py
│   │   ├── test_setup_model_provider.py
│   │   ├── test_setup_noninteractive.py
│   │   ├── test_setup_openclaw_migration.py
│   │   ├── test_setup_pin_values.py
│   │   ├── test_setup_prompt_menus.py
│   │   ├── test_setup_provider_catalog.py
│   │   ├── test_setup_reconfigure.py
│   │   ├── test_setup_reset_backup.py
│   │   ├── test_setup_summary_provider_warning.py
│   │   ├── test_setup_telemetry.py
│   │   ├── test_setup_terminal.py
│   │   ├── test_setup_tts_xai_oauth.py
│   │   ├── test_shallow_boundary_repair.py
│   │   ├── test_shallow_graft_prune.py
│   │   ├── test_shared_metrics_consent_windows.py
│   │   ├── test_shared_metrics_desktop.py
│   │   ├── test_shared_metrics_efficiency.py
│   │   ├── test_shared_metrics_engagement.py
│   │   ├── test_shared_metrics_gateway.py
│   │   ├── test_shared_metrics_harness.py
│   │   ├── test_shared_metrics_install_v4.py
│   │   ├── test_shared_metrics_loop.py
│   │   ├── test_shared_metrics_model.py
│   │   ├── test_shared_metrics_model_attribution.py
│   │   ├── test_shared_metrics_reliability.py
│   │   ├── test_shared_metrics_send_config.py
│   │   ├── test_shared_metrics_send_migration.py
│   │   ├── test_shared_metrics_send_wiring.py
│   │   ├── test_shared_metrics_sender.py
│   │   ├── test_shared_metrics_sender_e2e.py
│   │   ├── test_shared_metrics_signals.py
│   │   ├── test_shared_metrics_surface_attribution.py
│   │   ├── test_shared_metrics_tools_toggle.py
│   │   ├── test_shared_profile_warning.py
│   │   ├── test_shared_session_attach.py
│   │   ├── test_show_config_credential.py
│   │   ├── test_sibling_config_migration.py
│   │   ├── test_signal_handler_kanban_worker.py
│   │   ├── test_single_query_clarify.py
│   │   ├── test_single_query_exit_contract.py
│   │   ├── test_single_query_plugin_cli_ref.py
│   │   ├── test_single_query_session_finalize.py
│   │   ├── test_sizefmt.py
│   │   ├── test_skill_collision_visibility.py
│   │   ├── test_skills_config.py
│   │   ├── test_skills_hub.py
│   │   ├── test_skills_install_flags.py
│   │   ├── test_skills_provider_filter.py
│   │   ├── test_skills_skip_confirm.py
│   │   ├── test_skills_uninstall_flags.py
│   │   ├── test_skin_cmd.py
│   │   ├── test_skin_engine.py
│   │   ├── test_skin_palettes.py
│   │   ├── test_slack_cli.py
│   │   ├── test_slash_command_interrupt.py
│   │   ├── test_slash_command_metrics.py
│   │   ├── test_slash_confirm_windows.py
│   │   ├── test_slash_dispatch_table.py
│   │   ├── test_slash_undo_title_robustness.py
│   │   ├── test_smart_app_control_block.py
│   │   ├── test_source_build.py
│   │   ├── test_source_channel_integration.py
│   │   ├── test_source_check.py
│   │   ├── test_source_completion_stamp.py
│   │   ├── test_source_launcher_publication.py
│   │   ├── test_source_release_channels.py
│   │   ├── test_source_release_probe.py
│   │   ├── test_source_stamp.py
│   │   ├── test_spawn_gateway_restart_cooldown.py
│   │   ├── test_spawn_gateway_restart_reap.py
│   │   ├── test_spotify_auth.py
│   │   ├── test_sqlite3_cli_salvage_gate.py
│   │   ├── test_sqlite_runtime.py
│   │   ├── test_sqlite_util_canonical.py
│   │   ├── test_sse_done.py
│   │   ├── test_ssh_ownership_endpoint.py
│   │   ├── test_ssh_session_token_parser.py
│   │   ├── test_ssh_workspace_fs.py
│   │   ├── test_stale_aux_local_endpoint.py
│   │   ├── test_stale_pid_guard.py
│   │   ├── test_stale_root_module_bridge.py
│   │   ├── test_startup_fast_guards.py
│   │   ├── test_startup_model_routing.py
│   │   ├── test_startup_plugin_gating.py
│   │   ├── test_state_db_guard.py
│   │   ├── test_status.py
│   │   ├── test_status_bar_git_branch.py
│   │   ├── test_status_lines_held_during_stream_box.py
│   │   ├── test_status_model_provider.py
│   │   ├── test_status_provider_label.py
│   │   ├── test_status_report_contract.py
│   │   ├── test_stderr_timestamp.py
│   │   ├── test_stepfun_picker_merge.py
│   │   ├── test_steward_detection.py
│   │   ├── test_stream_delta_think_tag.py
│   │   ├── test_stream_flush_left.py
│   │   ├── test_stream_json.py
│   │   ├── test_stream_partial_line_flush.py
│   │   ├── test_stt_picker.py
│   │   ├── test_subagent_dock_collapse.py
│   │   ├── test_subagent_dock_surface.py
│   │   ├── test_subagent_monitor.py
│   │   ├── test_subagent_monitor_prompts.py
│   │   ├── test_subagent_monitor_resize.py
│   │   ├── test_subagent_monitor_ui.py
│   │   ├── test_subagent_notification_display.py
│   │   ├── test_subagent_shortcut.py
│   │   ├── test_subcommands_batch.py
│   │   ├── test_subcommands_final_batch.py
│   │   ├── test_subcommands_followup.py
│   │   ├── test_subcommands_profile_gateway.py
│   │   ├── test_subprocess_text_encoding.py
│   │   ├── test_subprocess_timeouts.py
│   │   ├── test_subscription_cli.py
│   │   ├── test_system_stats_platform.py
│   │   ├── test_systemd_optional_directives.py
│   │   ├── test_systemd_replace_dropin.py
│   │   ├── test_systemd_watchdog_unit.py
│   │   ├── test_tag_fetch_partial_clone.py
│   │   ├── test_taskkill_identity_windows_live.py
│   │   ├── test_teams_pipeline_plugin_cli.py
│   │   ├── test_telegram_managed_bot.py
│   │   ├── test_tencent_tokenhub_provider.py
│   │   ├── test_terminal_backend_docker_probe.py
│   │   ├── test_terminal_breadcrumbs.py
│   │   ├── test_terminal_bridge_profile_scope.py
│   │   ├── test_terminal_interrupt_recovery.py
│   │   ├── test_terminal_io_broken.py
│   │   ├── test_terminal_menu_fallbacks.py
│   │   ├── test_terminal_notify.py
│   │   ├── test_termios_drift_heal.py
│   │   ├── test_timeouts.py
│   │   ├── test_timestamps_command.py
│   │   ├── test_tips_catalog.py
│   │   ├── test_tool_availability_notices.py
│   │   ├── test_tool_gen_start_dedupe.py
│   │   ├── test_tool_progress_scrollback.py
│   │   ├── test_tool_token_estimation.py
│   │   ├── test_tools_config.py
│   │   ├── test_tools_config_post_setup.py
│   │   ├── test_tools_disable_enable.py
│   │   ├── test_toolset_validation.py
│   │   ├── test_top_level_value_flags_parity.py
│   │   ├── test_transformed_stream_output.py
│   │   ├── test_tts_picker.py
│   │   ├── test_tui_bundled.py
│   │   ├── test_tui_heap_sizing.py
│   │   ├── test_tui_launcher_skips_plugin_discovery.py
│   │   ├── test_tui_mouse_residue_suppression.py
│   │   ├── test_tui_npm_install.py
│   │   ├── test_tui_rapid_enter_paste.py
│   │   ├── test_tui_resume_flow.py
│   │   ├── test_tui_terminal_reset_on_exit.py
│   │   ├── test_unified_pool_quirk.py
│   │   ├── test_uninstall_dry_run.py
│   │   ├── test_uninstall_full_wipe_sweep.py
│   │   ├── test_uninstall_gateway_service.py
│   │   ├── test_uninstall_gui_userdata.py
│   │   ├── test_uninstall_install_kind.py
│   │   ├── test_uninstall_leftovers.py
│   │   ├── test_uninstall_node_symlinks.py
│   │   ├── test_uninstall_shell_configs.py
│   │   ├── test_uninstall_windows_bin_launchers.py
│   │   ├── test_unsupervised_pid1_warning.py
│   │   ├── test_update_apply_shallow_count.py
│   │   ├── test_update_autostash.py
│   │   ├── test_update_autostash_orphan_warning.py
│   │   ├── test_update_behind_count_recovery.py
│   │   ├── test_update_bootstrap_cache_refresh.py
│   │   ├── test_update_channel.py
│   │   ├── test_update_channel_stable.py
│   │   ├── test_update_cold_start_gateway_liveness.py
│   │   ├── test_update_command.py
│   │   ├── test_update_completion_process.py
│   │   ├── test_update_completion_routing.py
│   │   ├── test_update_concurrent_quarantine.py
│   │   ├── test_update_config_clears_custom_fields.py
│   │   ├── test_update_config_migration_on_current.py
│   │   ├── test_update_contract.py
│   │   ├── test_update_cron_deadlock_guard.py
│   │   ├── test_update_cua_pm.py
│   │   ├── test_update_detached_rescue_ref.py
│   │   ├── test_update_diverged_rescue_ref.py
│   │   ├── test_update_eol_churn.py
│   │   ├── test_update_existing_branch_baseline.py
│   │   ├── test_update_external_checkout.py
│   │   ├── test_update_external_profile_reconciliation.py
│   │   ├── test_update_fetch_failure_classifier.py
│   │   ├── test_update_fetch_timeout.py
│   │   ├── test_update_finish.py
│   │   ├── test_update_finish_stamp.py
│   │   ├── test_update_flat_install_state_gitignore.py
│   │   ├── test_update_fleet_check_fail_closed.py
│   │   ├── test_update_fleet_checkout_build_stamp.py
│   │   ├── test_update_fleet_completion.py
│   │   ├── test_update_fleet_home_scope.py
│   │   ├── test_update_fleet_incomplete_warning.py
│   │   ├── test_update_fleet_probe_resume_token.py
│   │   ├── test_update_fleet_restart_pending.py
│   │   ├── test_update_fleet_restart_timeout.py
│   │   ├── test_update_fleet_snapshot_settle.py
│   │   ├── test_update_gateway_launcher_refresh.py
│   │   ├── test_update_gateway_restart_aborted.py
│   │   ├── test_update_gateway_restart_fallback.py
│   │   ├── test_update_hangup_protection.py
│   │   ├── test_update_head_moved_gate.py
│   │   ├── test_update_host_obligation.py
│   │   ├── test_update_import_guard.py
│   │   ├── test_update_interrupted_pull.py
│   │   ├── test_update_inventory.py
│   │   ├── test_update_launch_completion.py
│   │   ├── test_update_launchd_fleet_restart.py
│   │   ├── test_update_launchd_restart_verification.py
│   │   ├── test_update_launchd_unloaded_gateway.py
│   │   ├── test_update_list_venv_holders.py
│   │   ├── test_update_live_output.py
│   │   ├── test_update_lock.py
│   │   ├── test_update_messages.py
│   │   ├── test_update_missing_configured_deps.py
│   │   ├── test_update_modified_notice.py
│   │   ├── test_update_narrow_clone_compare_ref.py
│   │   ├── test_update_narrow_clone_refspec.py
│   │   ├── test_update_no_gateway_restart.py
│   │   ├── test_update_obligation_identity.py
│   │   ├── test_update_owning_install.py
│   │   ├── test_update_parked_branch_guard.py
│   │   ├── test_update_pm_git.py
│   │   ├── test_update_post_pull_syntax_guard.py
│   │   ├── test_update_products.py
│   │   ├── test_update_receipt.py
│   │   ├── test_update_receipt_endpoint.py
│   │   ├── test_update_receipt_pm_embed.py
│   │   ├── test_update_receipt_scope.py
│   │   ├── test_update_receipt_truthfulness.py
│   │   ├── test_update_restart_recovery.py
│   │   ├── test_update_scoped_reconciliation.py
│   │   ├── test_update_secret_import_lock.py
│   │   ├── test_update_serve_generation_recovery.py
│   │   ├── test_update_shallow_heal.py
│   │   ├── test_update_shim_self_lock.py
│   │   ├── test_update_sqlite_remediation.py
│   │   ├── test_update_ssl_cert_file.py
│   │   ├── test_update_stage.py
│   │   ├── test_update_stale_dashboard.py
│   │   ├── test_update_stale_gateway_yield.py
│   │   ├── test_update_state_autorestore.py
│   │   ├── test_update_target_identity.py
│   │   ├── test_update_unit_client_budget.py
│   │   ├── test_update_upstream_prompt_noninteractive.py
│   │   ├── test_update_venv_holder_retirement.py
│   │   ├── test_update_version_report.py
│   │   ├── test_update_wedged_gateway.py
│   │   ├── test_update_windows_cross_install_gateway.py
│   │   ├── test_update_zip_completion.py
│   │   ├── test_update_zip_fallback_guards.py
│   │   ├── test_update_zip_release_preserve.py
│   │   ├── test_update_zip_symlink_reject.py
│   │   ├── test_update_zip_sync_failure.py
│   │   ├── test_update_zip_two_phase.py
│   │   ├── test_upstage_provider.py
│   │   ├── test_urllib_security.py
│   │   ├── test_usage_command.py
│   │   ├── test_user_provider_timeout_only_entry.py
│   │   ├── test_user_providers_model_switch.py
│   │   ├── test_ux_messages_chat_sessions.py
│   │   ├── test_ux_messages_startup.py
│   │   ├── test_vault_sources_shape.py
│   │   ├── test_venv_current_launch.py
│   │   ├── test_venv_holder_classifier.py
│   │   ├── test_venv_holder_windows_live.py
│   │   ├── test_venv_sync.py
│   │   ├── test_venv_sync_currency.py
│   │   ├── test_verify_console_scripts.py
│   │   ├── test_version_command.py
│   │   ├── test_version_info.py
│   │   ├── test_vertex_model_picker.py
│   │   ├── test_vertex_provider.py
│   │   ├── test_video_gen_picker.py
│   │   ├── test_vim_mode_command.py
│   │   ├── test_voice_wrapper.py
│   │   ├── test_wake_word_config_schema.py
│   │   ├── test_warning_callback_conservation.py
│   │   ├── test_web_analytics_corrupt_store.py
│   │   ├── test_web_git_gh_stderr.py
│   │   ├── test_web_logs_async.py
│   │   ├── test_web_memory_provider_setup_install.py
│   │   ├── test_web_memory_user_dir_provider.py
│   │   ├── test_web_multi_profile_scope.py
│   │   ├── test_web_oauth_abbble.py
│   │   ├── test_web_oauth_dispatch.py
│   │   ├── test_web_plugins_catalog.py
│   │   ├── test_web_profile_delete_settlement.py
│   │   ├── test_web_profile_soul_writes.py
│   │   ├── test_web_profiles_model_scope.py
│   │   ├── test_web_profiles_off_loop.py
│   │   ├── test_web_provider_selection.py
│   │   ├── test_web_read_coalescing.py
│   │   ├── test_web_recommended_default_profile.py
│   │   ├── test_web_routers_destructive_profile_scope.py
│   │   ├── test_web_routers_endpoint_probe.py
│   │   ├── test_web_routers_tools_install_on_enable.py
│   │   ├── test_web_server.py
│   │   ├── test_web_server_approvals_broadcast.py
│   │   ├── test_web_server_auto_archive_gateway_lock.py
│   │   ├── test_web_server_auto_archive_profile_config.py
│   │   ├── test_web_server_boot_handshake.py
│   │   ├── test_web_server_chat_workspaces.py
│   │   ├── test_web_server_config_offloop.py
│   │   ├── test_web_server_console_ws.py
│   │   ├── test_web_server_cron_profiles.py
│   │   ├── test_web_server_executor_isolation.py
│   │   ├── test_web_server_files.py
│   │   ├── test_web_server_fs.py
│   │   ├── test_web_server_gateway_topology.py
│   │   ├── test_web_server_git.py
│   │   ├── test_web_server_host_header.py
│   │   ├── test_web_server_idle_exit.py
│   │   ├── test_web_server_idle_proof.py
│   │   ├── test_web_server_launch_env_freeze.py
│   │   ├── test_web_server_media_async.py
│   │   ├── test_web_server_messaging_profiles.py
│   │   ├── test_web_server_messaging_stale_runtime.py
│   │   ├── test_web_server_profile_unification.py
│   │   ├── test_web_server_pty_idle_backoff.py
│   │   ├── test_web_server_pty_import.py
│   │   ├── test_web_server_pty_reconnect.py
│   │   ├── test_web_server_session_search.py
│   │   ├── test_web_server_sessiondb_eventloop.py
│   │   ├── test_web_server_skew_exit.py
│   │   ├── test_web_server_skill_editor.py
│   │   ├── test_web_server_skills_profiles.py
│   │   ├── test_web_server_speak_stream.py
│   │   ├── test_web_server_status_topology_cache.py
│   │   ├── test_web_server_stt_lease.py
│   │   ├── test_web_server_tts_lease.py
│   │   ├── test_web_server_ws_ping.py
│   │   ├── test_web_status_watchdog_surfaces.py
│   │   ├── test_web_ui_build.py
│   │   ├── test_web_unknown_profile_404.py
│   │   ├── test_webhook_cli.py
│   │   ├── test_whatsapp_cloud_setup.py
│   │   ├── test_whatsapp_missing_runtime.py
│   │   ├── test_whatsapp_onboarding.py
│   │   ├── test_whatsapp_setup_ordering.py
│   │   ├── test_win_pty_bridge.py
│   │   ├── test_windows_gateway_cold_start_desktop_lifecycle.py
│   │   ├── test_windows_gateway_job_teardown.py
│   │   ├── test_windows_relaunch_verify_budget.py
│   │   ├── test_windows_update_restart_reconciliation.py
│   │   ├── test_worktree.py
│   │   ├── test_worktree_command.py
│   │   ├── test_worktree_gc.py
│   │   ├── test_worktree_pushed_tier.py
│   │   ├── test_worktree_security.py
│   │   ├── test_worktree_selfheal.py
│   │   ├── test_worktree_sync_base.py
│   │   ├── test_ws_auth_display_ticket.py
│   │   ├── test_xai_curated_models.py
│   │   ├── test_xai_model_flow.py
│   │   ├── test_xai_oauth_profile_auth.py
│   │   ├── test_xai_oauth_refresh.py
│   │   ├── test_xai_oauth_writethrough.py
│   │   ├── test_xai_provider_labels.py
│   │   ├── test_xai_retirement.py
│   │   ├── test_xiaomi_provider.py
│   │   └── test_yolo_startup_order.py
│   ├── hermes_platform/   # 7 files
│   │   ├── __init__.py
│   │   ├── test_declaration.py
│   │   ├── test_facts.py
│   │   ├── test_import_hygiene.py
│   │   ├── test_products.py
│   │   ├── test_resolver_app.py
│   │   └── test_resolver_core.py
│   ├── hermes_state/   # 146 files
│   │   ├── __init__.py
│   │   ├── _wal_generation_harness.py
│   │   ├── test_append_message_after_close.py
│   │   ├── test_append_messages_batch.py
│   │   ├── test_auto_archived_lineage_reactivation.py
│   │   ├── test_auto_vacuum_holder_gate.py
│   │   ├── test_auto_vacuum_in_process_holder_gate.py
│   │   ├── test_automatic_ended_stamp.py
│   │   ├── test_aux_usage_accounting.py
│   │   ├── test_background_review_session_isolation.py
│   │   ├── test_bounded_recent_sessions.py
│   │   ├── test_canonical_title_guard.py
│   │   ├── test_clean_close_residual_poison.py
│   │   ├── test_compacted_message_reactions.py
│   │   ├── test_composite_carrier_rewind.py
│   │   ├── test_compression_lease_refresh_before_publish.py
│   │   ├── test_compression_lineage_guard.py
│   │   ├── test_compression_watermark_commit.py
│   │   ├── test_conftest_wal_gate.py
│   │   ├── test_conversation_root.py
│   │   ├── test_corrupt_row_robustness.py
│   │   ├── test_cross_vm_fs_wal_refusal.py
│   │   ├── test_dedupe_migration_contention.py
│   │   ├── test_delegate_cascade.py
│   │   ├── test_delegate_child_routing_inheritance.py
│   │   ├── test_delete_mode_read_busy_wait.py
│   │   ├── test_delete_session_write_guards.py
│   │   ├── test_deleted_wal_checkpoint_guard.py
│   │   ├── test_deleted_wal_generation_guard.py
│   │   ├── test_disk_full_error.py
│   │   ├── test_display_projection_parity.py
│   │   ├── test_display_split_heal.py
│   │   ├── test_empty_sweep_archived_transcript.py
│   │   ├── test_fts_cjk_bigram.py
│   │   ├── test_fts_fresh_bootstrap_admission.py
│   │   ├── test_fts_holder_instance_scope.py
│   │   ├── test_fts_index_fail_open.py
│   │   ├── test_fts_orphan_shadow_repair.py
│   │   ├── test_fts_projection_integrity.py
│   │   ├── test_fts_rebuild_admission.py
│   │   ├── test_fts_runtime_rebuild.py
│   │   ├── test_fts_tool_write_bounds.py
│   │   ├── test_fts_trigram_cron_exclusion.py
│   │   ├── test_fts_trigram_subagent_exclusion.py
│   │   ├── test_fts_update_of_narrowing.py
│   │   ├── test_get_anchored_view.py
│   │   ├── test_get_messages_around.py
│   │   ├── test_get_messages_include_compacted.py
│   │   ├── test_guest_durability_barriers.py
│   │   ├── test_hermes_state.py
│   │   ├── test_hermes_state_compression_busy_retry.py
│   │   ├── test_hermes_state_compression_locks.py
│   │   ├── test_hermes_state_ids.py
│   │   ├── test_hermes_state_readonly_preflight.py
│   │   ├── test_hermes_state_ux_messages.py
│   │   ├── test_hermes_state_wal_fallback.py
│   │   ├── test_isolation_marker_env.py
│   │   ├── test_journal_mode_config.py
│   │   ├── test_journal_mode_upgrade_warning.py
│   │   ├── test_live_db_guard_ancestry.py
│   │   ├── test_live_db_isolation_guard.py
│   │   ├── test_lockguard_fcntl_tolerance.py
│   │   ├── test_message_uid.py
│   │   ├── test_named_profile_session_db.py
│   │   ├── test_never_active_keyed_prune.py
│   │   ├── test_no_locked_readers_gate.py
│   │   ├── test_no_more_rows_retry.py
│   │   ├── test_orphan_gateway_session_repair.py
│   │   ├── test_orphan_sweep_cross_backend.py
│   │   ├── test_pinned_archived_sidebar.py
│   │   ├── test_prune_activity_recency.py
│   │   ├── test_purge_profile_state.py
│   │   ├── test_read_path_transient_ioerr.py
│   │   ├── test_readonly_fts_decode_error.py
│   │   ├── test_reasoning_roundtrip.py
│   │   ├── test_rebuild_table_atomic.py
│   │   ├── test_recent_model_route.py
│   │   ├── test_rekey_profile_state.py
│   │   ├── test_remove_session_files_glob_escape.py
│   │   ├── test_replace_messages_archive_siblings.py
│   │   ├── test_replace_messages_archives_suffix_only.py
│   │   ├── test_resolve_resume_session_id.py
│   │   ├── test_restore_alternation_repair.py
│   │   ├── test_retired_wal_generation_capture.py
│   │   ├── test_rewind_surfaces_invariant.py
│   │   ├── test_schema_read_probe.py
│   │   ├── test_search_or_relaxed_fallback.py
│   │   ├── test_session_archived_round_trip.py
│   │   ├── test_session_archiving.py
│   │   ├── test_session_db_acp_cwd_backfill.py
│   │   ├── test_session_db_context_manager.py
│   │   ├── test_session_db_leak_sweep.py
│   │   ├── test_session_db_profile_stamp.py
│   │   ├── test_session_db_read_conn_pool.py
│   │   ├── test_session_db_read_path_split.py
│   │   ├── test_session_delete_profile_isolation.py
│   │   ├── test_session_export_timings.py
│   │   ├── test_session_git_metadata_generation.py
│   │   ├── test_session_hidden.py
│   │   ├── test_session_lifecycle_status.py
│   │   ├── test_session_list_index_choice.py
│   │   ├── test_session_md_export.py
│   │   ├── test_session_model_usage_pk_heal.py
│   │   ├── test_session_read_state.py
│   │   ├── test_session_turn_lease.py
│   │   ├── test_session_workspace_binding.py
│   │   ├── test_shared_session_db_registry.py
│   │   ├── test_show_subagents_listing.py
│   │   ├── test_sqlite_lock_safe_inspection.py
│   │   ├── test_sqlite_wal_reset_gate.py
│   │   ├── test_stale_tool_call_marker_session_repair.py
│   │   ├── test_startup_maintenance_lease.py
│   │   ├── test_state_db_corrupt_quarantine.py
│   │   ├── test_state_db_darwin_fd_scan_hang.py
│   │   ├── test_state_db_file_identity.py
│   │   ├── test_state_db_fts_segment_collision_probe.py
│   │   ├── test_state_db_holders.py
│   │   ├── test_state_db_holders_windows_live.py
│   │   ├── test_state_db_lock_fail_closed.py
│   │   ├── test_state_db_maintenance_conformance.py
│   │   ├── test_state_db_malformed_repair.py
│   │   ├── test_state_db_notadb_fail_closed.py
│   │   ├── test_state_db_repair_live_writer_guard.py
│   │   ├── test_state_db_repair_loop_cap.py
│   │   ├── test_state_db_repair_loop_mtime.py
│   │   ├── test_state_db_repair_non_destructive.py
│   │   ├── test_state_db_second_process_maintenance.py
│   │   ├── test_state_db_stats.py
│   │   ├── test_state_db_wal_unlink_race.py
│   │   ├── test_state_db_write_durability.py
│   │   ├── test_state_synchronous_pragma.py
│   │   ├── test_storage_failure_copy.py
│   │   ├── test_storage_health_latch.py
│   │   ├── test_sweep_orphaned_sessions.py
│   │   ├── test_tail_rewind_semantics.py
│   │   ├── test_telegram_topic_selfheal.py
│   │   ├── test_unaddressed_rewrite_identity.py
│   │   ├── test_wal_active_confirmed.py
│   │   ├── test_wal_checkpoint_strategy.py
│   │   ├── test_wal_lock_guard.py
│   │   ├── test_wal_lock_guard_lifecycle.py
│   │   ├── test_watermark_interplay.py
│   │   ├── test_write_lock_owner_attribution.py
│   │   ├── test_write_lock_patience.py
│   │   ├── test_writer_conn_thread_safety.py
│   │   └── test_zeroed_state_db.py
│   ├── install/   # 72 files, 1 dirs
│   │   ├── e2e-assets/   # 62 files, 1 dirs
│   │   │   ├── launch-capture/   # 2 files
│   │   │   │   ├── pm-launch.py
│   │   │   │   └── sitecustomize.py
│   │   │   ├── bundle-inputs.mjs
│   │   │   ├── bundle-manifest.cjs
│   │   │   ├── bundle-plan.mjs
│   │   │   ├── bundle-smoke-metadata.mjs
│   │   │   ├── desktop-smoke-windows.ps1
│   │   │   ├── desktop-smoke.ts
│   │   │   ├── drive-dmg-install.sh
│   │   │   ├── drive-update.cjs
│   │   │   ├── install-and-launch.ahk
│   │   │   ├── install-button.png
│   │   │   ├── installer-common.sh
│   │   │   ├── known-failures.cjs
│   │   │   ├── known-failures.json
│   │   │   ├── launch-button.png
│   │   │   ├── launch-from-spec.mjs
│   │   │   ├── mac-bundled-feed.mjs
│   │   │   ├── mac-bundled-manifest.cjs
│   │   │   ├── mac-bundled-relaunch-watch.cjs
│   │   │   ├── mac-bundled-serve.mjs
│   │   │   ├── mac-bundled-update-driver.mjs
│   │   │   ├── mac-bundled-verify.mjs
│   │   │   ├── mock-provider.mjs
│   │   │   ├── mock-provider.sh
│   │   │   ├── playback.html
│   │   │   ├── preserve-plugins.sh
│   │   │   ├── preserve-user-state.sh
│   │   │   ├── process-close.cjs
│   │   │   ├── pty-run.py
│   │   │   ├── record-start.ps1
│   │   │   ├── record-start.sh
│   │   │   ├── record-stop.ps1
│   │   │   ├── record-stop.sh
│   │   │   ├── red-tracker.mjs
│   │   │   ├── smoke-env.d.mts
│   │   │   ├── smoke-env.mjs
│   │   │   ├── source-branch-probe.cjs
│   │   │   ├── source-build-env.ps1
│   │   │   ├── source-build-env.sh
│   │   │   ├── source-desktop-smoke.mjs
│   │   │   ├── source-driver.ps1
│   │   │   ├── source-driver.sh
│   │   │   ├── source-runtime-settle.d.mts
│   │   │   ├── source-runtime-settle.mjs
│   │   │   ├── source-update-command.sh
│   │   │   ├── source-update-observer.mjs
│   │   │   ├── source_driver.py
│   │   │   ├── ts-prefix.ps1
│   │   │   ├── ts-prefix.sh
│   │   │   ├── update-ui.cjs
│   │   │   ├── update-window-chat.d.mts
│   │   │   ├── update-window-chat.mjs
│   │   │   ├── user-state-actions.sh
│   │   │   ├── verify-plugin-preservation.py
│   │   │   ├── verify-user-state.py
│   │   │   ├── window-input.cjs
│   │   │   ├── windows-bundle-metadata.ps1
│   │   │   ├── windows-bundle-metadata.test.ps1
│   │   │   ├── windows-bundled-drive-update.ps1
│   │   │   ├── windows-bundled-helpers.mjs
│   │   │   └── windows-bundled-helpers.test.mjs
│   │   ├── BUNDLED_UPDATES.md
│   │   ├── KNOWN_FAILURES.md
│   │   ├── README.md
│   │   ├── installer-script-e2e.sh
│   │   ├── macos-bundle-smoke.sh
│   │   ├── macos-bundled-e2e.sh
│   │   ├── macos-desktop-e2e.sh
│   │   ├── windows-bundle-smoke.ps1
│   │   ├── windows-bundled-e2e.ps1
│   │   └── windows-e2e.ps1
│   ├── installation/   # 2 files
│   │   ├── __init__.py
│   │   └── test_installer_common.py
│   ├── integration/   # 1 files
│   │   └── test_local_runtime_pm_download.py
│   ├── manual/   # 2 files
│   │   ├── cron_inchannel_dm_e2e.py
│   │   └── cron_inchannel_e2e.py
│   ├── monitoring/   # 6 files
│   │   ├── __init__.py
│   │   ├── test_cron_health_export.py
│   │   ├── test_emitter.py
│   │   ├── test_export_redaction.py
│   │   ├── test_gateway_health_export.py
│   │   └── test_otlp_exporter.py
│   ├── openviking_plugin/   # 1 files
│   │   └── test_openviking.py
│   ├── perf_guards/   # 1 files
│   │   └── test_pattern_b_scaling.py
│   ├── plugins/   # 148 files, 11 dirs
│   │   ├── browser/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── check_parity_vs_main.py
│   │   │   └── test_browser_provider_plugins.py
│   │   ├── dashboard_auth/   # 6 files
│   │   │   ├── test_basic_provider.py
│   │   │   ├── test_drain_provider.py
│   │   │   ├── test_nous_provider.py
│   │   │   ├── test_opaque_bearer_not_unreachable.py
│   │   │   ├── test_self_hosted_provider.py
│   │   │   └── test_supabase_provider.py
│   │   ├── fixtures/   # 1 files
│   │   │   └── kanban_touch_drag_probe.js
│   │   ├── image_gen/   # 10 files
│   │   │   ├── __init__.py
│   │   │   ├── check_parity_vs_main.py
│   │   │   ├── test_deepinfra_provider.py
│   │   │   ├── test_fal_provider.py
│   │   │   ├── test_krea_provider.py
│   │   │   ├── test_meta_ai_provider.py
│   │   │   ├── test_openai_codex_provider.py
│   │   │   ├── test_openai_provider.py
│   │   │   ├── test_openrouter_compat_provider.py
│   │   │   └── test_xai_provider.py
│   │   ├── memory/   # 26 files
│   │   │   ├── __init__.py
│   │   │   ├── test_bom_tolerant_config_reads.py
│   │   │   ├── test_byterover_multiplex_child_env.py
│   │   │   ├── test_byterover_provider.py
│   │   │   ├── test_config_schema.py
│   │   │   ├── test_disabled_provider_not_loaded.py
│   │   │   ├── test_discovery_sources.py
│   │   │   ├── test_holographic_auto_extract.py
│   │   │   ├── test_holographic_profile_db_path.py
│   │   │   ├── test_holographic_retrieval.py
│   │   │   ├── test_holographic_save_config.py
│   │   │   ├── test_holographic_shutdown_closes_db.py
│   │   │   ├── test_holographic_store.py
│   │   │   ├── test_mem0_backend.py
│   │   │   ├── test_mem0_backend_integration.py
│   │   │   ├── test_mem0_providers.py
│   │   │   ├── test_mem0_setup.py
│   │   │   ├── test_mem0_v3.py
│   │   │   ├── test_memory_lazy_install.py
│   │   │   ├── test_multiplex_memory_identity_scope.py
│   │   │   ├── test_openviking_endpoint_always_blocked.py
│   │   │   ├── test_openviking_optional_peer.py
│   │   │   ├── test_openviking_provider.py
│   │   │   ├── test_openviking_shutdown.py
│   │   │   ├── test_provider_threads_inherit_profile.py
│   │   │   └── test_retaindb_provider.py
│   │   ├── model_providers/   # 15 files
│   │   │   ├── test_commandcode_profile.py
│   │   │   ├── test_copilot_profile.py
│   │   │   ├── test_custom_profile.py
│   │   │   ├── test_deepinfra_profile.py
│   │   │   ├── test_deepseek_profile.py
│   │   │   ├── test_fireworks_profile.py
│   │   │   ├── test_gemini_profile.py
│   │   │   ├── test_kimi_profile.py
│   │   │   ├── test_minimax_profile.py
│   │   │   ├── test_nous_profile.py
│   │   │   ├── test_ollama_cloud_profile.py
│   │   │   ├── test_opencode_go_profile.py
│   │   │   ├── test_thinking_toggle_parity.py
│   │   │   ├── test_upstage_profile.py
│   │   │   └── test_zai_profile.py
│   │   ├── platforms/   # 28 files, 4 dirs
│   │   │   ├── buzz/   # 1 files
│   │   │   │   └── test_buzz_unscoped_requirement_gate.py
│   │   │   ├── matrix/   # 1 files
│   │   │   │   └── test_blank_config_env_fallback.py
│   │   │   ├── photon/   # 22 files
│   │   │   │   ├── test_auth.py
│   │   │   │   ├── test_check_requirements_risks.py
│   │   │   │   ├── test_fatal_notify_self_cancel.py
│   │   │   │   ├── test_inbound.py
│   │   │   │   ├── test_markdown.py
│   │   │   │   ├── test_mention_gating.py
│   │   │   │   ├── test_multiplex_profile_scope.py
│   │   │   │   ├── test_npm_error_log_regression.py
│   │   │   │   ├── test_outbound_media.py
│   │   │   │   ├── test_overflow_recovery.py
│   │   │   │   ├── test_poll_clarify.py
│   │   │   │   ├── test_presence_watchdog.py
│   │   │   │   ├── test_reactions.py
│   │   │   │   ├── test_rich_links.py
│   │   │   │   ├── test_runtime_record.py
│   │   │   │   ├── test_setup_access.py
│   │   │   │   ├── test_sidecar_deps_stale.py
│   │   │   │   ├── test_sidecar_lifecycle.py
│   │   │   │   ├── test_sidecar_paths.py
│   │   │   │   ├── test_spectrum_patch.py
│   │   │   │   ├── test_url_send_path.py
│   │   │   │   └── test_zombie_stream_watchdog.py
│   │   │   ├── telegram/   # 1 files
│   │   │   │   └── test_allowlist_json_adapter.py
│   │   │   ├── test_bracket_list_allowlists.py
│   │   │   ├── test_discord_gate_isolation.py
│   │   │   └── test_interactive_setup_reconfigure_gate.py
│   │   ├── transcription/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── check_parity_vs_main.py
│   │   ├── tts/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── check_parity_vs_main.py
│   │   ├── video_gen/   # 6 files
│   │   │   ├── __init__.py
│   │   │   ├── test_deepinfra_provider.py
│   │   │   ├── test_fal_plugin.py
│   │   │   ├── test_openrouter.py
│   │   │   ├── test_xai_plugin.py
│   │   │   └── test_xai_plugin_integration.py
│   │   ├── web/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── test_web_search_provider_plugins.py
│   │   ├── __init__.py
│   │   ├── test_a2a_phase23.py
│   │   ├── test_a2a_plugin.py
│   │   ├── test_a2a_tools_gate.py
│   │   ├── test_achievements_plugin.py
│   │   ├── test_chronos_cron.py
│   │   ├── test_chronos_verify.py
│   │   ├── test_context_engine_user_dir.py
│   │   ├── test_discord_runtime_failure.py
│   │   ├── test_disk_cleanup_plugin.py
│   │   ├── test_google_meet_audio.py
│   │   ├── test_google_meet_node.py
│   │   ├── test_google_meet_plugin.py
│   │   ├── test_google_meet_realtime.py
│   │   ├── test_holographic_vector_storage.py
│   │   ├── test_kanban_attachments.py
│   │   ├── test_kanban_board_done_order.py
│   │   ├── test_kanban_board_lifecycle_api.py
│   │   ├── test_kanban_board_project_api.py
│   │   ├── test_kanban_dashboard_plugin.py
│   │   ├── test_kanban_dashboard_task_updated_hook.py
│   │   ├── test_kanban_estimate.py
│   │   ├── test_kanban_events_tail.py
│   │   ├── test_kanban_link_tasks.py
│   │   ├── test_kanban_model_override.py
│   │   ├── test_kanban_read_admission.py
│   │   ├── test_kanban_ws_idle_disconnect.py
│   │   ├── test_langfuse_max_depth.py
│   │   ├── test_langfuse_plugin.py
│   │   ├── test_memory_hook_registration.py
│   │   ├── test_multiplex_plugin_cache_scope.py
│   │   ├── test_plugin_loader.py
│   │   ├── test_plugin_loader_unreadable.py
│   │   ├── test_plugin_paths_follow_profile.py
│   │   ├── test_plugin_storage.py
│   │   ├── test_plugin_utils.py
│   │   ├── test_plugins_manage_profile_scope.py
│   │   ├── test_retaindb_plugin.py
│   │   ├── test_scoped_secret_readers_fail_closed.py
│   │   ├── test_secret_scope_plugin_families.py
│   │   ├── test_security_guidance_plugin.py
│   │   ├── test_teams_pipeline_meetings.py
│   │   ├── test_teams_pipeline_plugin.py
│   │   ├── test_telegram_polling_progress_ptb.py
│   │   ├── test_telegram_update_admission.py
│   │   ├── test_transform_api_error_classification_hook.py
│   │   └── test_transform_tool_result_hook.py
│   ├── pm/   # 118 files
│   │   ├── __init__.py
│   │   ├── _fixtures.py
│   │   ├── _range_server.py
│   │   ├── activation_support.py
│   │   ├── conftest.py
│   │   ├── test_activate_fish.py
│   │   ├── test_activate_scripts.py
│   │   ├── test_activation_runtime.py
│   │   ├── test_activation_setup.py
│   │   ├── test_agent_browser_package.py
│   │   ├── test_archive_safety.py
│   │   ├── test_artifact_mirror.py
│   │   ├── test_bootstrap_import_closure.py
│   │   ├── test_build_operations.py
│   │   ├── test_chromium.py
│   │   ├── test_cli_progress.py
│   │   ├── test_cold_runtime_e2e.py
│   │   ├── test_cua_driver_package.py
│   │   ├── test_custom_root_union.py
│   │   ├── test_darwin_build.py
│   │   ├── test_deb_safety.py
│   │   ├── test_dmgbuild_package.py
│   │   ├── test_download_mirrors.py
│   │   ├── test_download_progress.py
│   │   ├── test_download_retry_limits.py
│   │   ├── test_download_serial_fallback.py
│   │   ├── test_download_state.py
│   │   ├── test_downloader.py
│   │   ├── test_downloader_integrity.py
│   │   ├── test_environment_build.py
│   │   ├── test_environment_script.py
│   │   ├── test_extras.py
│   │   ├── test_feature_inventory.py
│   │   ├── test_features.py
│   │   ├── test_ffmpeg_resolution.py
│   │   ├── test_generation_durability.py
│   │   ├── test_held_entry_windows_live.py
│   │   ├── test_index_bridging.py
│   │   ├── test_install_default_closure.py
│   │   ├── test_install_download_control.py
│   │   ├── test_install_extra.py
│   │   ├── test_install_state_permissions.py
│   │   ├── test_installed_package.py
│   │   ├── test_lazy_install_policy.py
│   │   ├── test_lease_reselection.py
│   │   ├── test_llamacpp_pins.py
│   │   ├── test_lockfile_publication.py
│   │   ├── test_member_selection.py
│   │   ├── test_network.py
│   │   ├── test_network_retries.py
│   │   ├── test_no_lazy_deps.py
│   │   ├── test_node_release_candidates.py
│   │   ├── test_node_resolution.py
│   │   ├── test_node_sidecar.py
│   │   ├── test_npm_dist_tags.py
│   │   ├── test_npm_self_install.py
│   │   ├── test_plugin_declarations.py
│   │   ├── test_plugin_inputs.py
│   │   ├── test_plugin_survival_contract.py
│   │   ├── test_plugins_state.py
│   │   ├── test_pm_authority.py
│   │   ├── test_pm_bionic.py
│   │   ├── test_pm_core.py
│   │   ├── test_pm_musl.py
│   │   ├── test_progress.py
│   │   ├── test_project_relock.py
│   │   ├── test_python_release_identity.py
│   │   ├── test_receipt.py
│   │   ├── test_recovery.py
│   │   ├── test_restart_needed.py
│   │   ├── test_ripgrep_vc_runtime.py
│   │   ├── test_runtime.py
│   │   ├── test_runtime_boot_gc.py
│   │   ├── test_runtime_bootstrap_tls.py
│   │   ├── test_runtime_context_home.py
│   │   ├── test_runtime_entrypoints.py
│   │   ├── test_runtime_gc.py
│   │   ├── test_runtime_journal_concurrent_edit.py
│   │   ├── test_runtime_journal_safety.py
│   │   ├── test_runtime_selection.py
│   │   ├── test_runtime_wheelhouse.py
│   │   ├── test_security_consumers.py
│   │   ├── test_setup_lock_format.py
│   │   ├── test_shell_candidates.py
│   │   ├── test_shell_discovery.py
│   │   ├── test_source_launcher_stages.py
│   │   ├── test_source_update_launch.py
│   │   ├── test_stage_only.py
│   │   ├── test_startup_activation.py
│   │   ├── test_startup_recovery.py
│   │   ├── test_store_extensions.py
│   │   ├── test_store_extract.py
│   │   ├── test_store_lock_wait.py
│   │   ├── test_store_resume.py
│   │   ├── test_takeover_preparation.py
│   │   ├── test_termux_libs.py
│   │   ├── test_tree_digest_links.py
│   │   ├── test_update.py
│   │   ├── test_update_artifact_refresh.py
│   │   ├── test_update_auth_scope.py
│   │   ├── test_update_dependency_legs.py
│   │   ├── test_update_failure_status.py
│   │   ├── test_update_request_reuse.py
│   │   ├── test_uv_cache.py
│   │   ├── test_uv_cache_seed.py
│   │   ├── test_uv_python.py
│   │   ├── test_venv_sync_ambient_config.py
│   │   ├── test_windows_build_deps.py
│   │   ├── test_worker.py
│   │   ├── test_worker_observers.py
│   │   ├── test_worker_publication.py
│   │   ├── test_worker_receipts.py
│   │   ├── test_worker_registry.py
│   │   ├── test_worker_stdio.py
│   │   ├── test_workspace.py
│   │   ├── test_workspace_build_inputs.py
│   │   ├── test_workspace_output_encoding.py
│   │   └── test_zip_symlinks.py
│   ├── providers/   # 18 files
│   │   ├── __init__.py
│   │   ├── fake_pkce_idp.py
│   │   ├── test_auth_registry_import_order.py
│   │   ├── test_auth_registry_mid_discovery.py
│   │   ├── test_e2e_wiring.py
│   │   ├── test_entry_point_discovery.py
│   │   ├── test_fetch_models_base_url.py
│   │   ├── test_installed_plugin_discovery.py
│   │   ├── test_meta_ai_profile.py
│   │   ├── test_minerva_profile.py
│   │   ├── test_named_custom_reasoning.py
│   │   ├── test_oauth_pkce_plugin.py
│   │   ├── test_plugin_discovery.py
│   │   ├── test_profile_home_layers.py
│   │   ├── test_profile_wiring.py
│   │   ├── test_provider_profiles.py
│   │   ├── test_provider_registry.py
│   │   └── test_transport_parity.py
│   ├── scripts/   # 133 files, 2 dirs
│   │   ├── desktop_update/   # 13 files
│   │   │   ├── test_desktop_update_gateway_flag.py
│   │   │   ├── test_desktop_update_linux_gate.py
│   │   │   ├── test_desktop_update_linux_gate_arm.py
│   │   │   ├── test_desktop_update_macos_no_browser.py
│   │   │   ├── test_desktop_update_shim_profile_cleanup.py
│   │   │   ├── test_desktop_update_shim_progress.py
│   │   │   ├── test_desktop_update_tcc_heal.py
│   │   │   ├── test_desktop_update_windows_cwd.py
│   │   │   ├── test_desktop_update_windows_pipe_drain.py
│   │   │   ├── test_desktop_update_windows_progress.py
│   │   │   ├── test_desktop_update_windows_python_handoff.py
│   │   │   ├── test_desktop_update_windows_timestamp.py
│   │   │   └── test_desktop_update_windows_ui_delivery.py
│   │   ├── install/   # 22 files
│   │   │   ├── test_dmg_install_driver.py
│   │   │   ├── test_install_clone_throttle_fallback.py
│   │   │   ├── test_install_desktop_product_present.py
│   │   │   ├── test_install_diverged_rescue_ref.py
│   │   │   ├── test_install_ps1_execution_policy.py
│   │   │   ├── test_install_ps1_iex_failure.py
│   │   │   ├── test_install_ps1_json_failure_frame.py
│   │   │   ├── test_install_ps1_managed_python_provenance.py
│   │   │   ├── test_install_ps1_native_calls.py
│   │   │   ├── test_install_ps1_pinned_git_extract.py
│   │   │   ├── test_install_ps1_script_suites.py
│   │   │   ├── test_install_ps1_skipsetup_alias.py
│   │   │   ├── test_install_ps1_staged_git.py
│   │   │   ├── test_install_sh_existing_destination.py
│   │   │   ├── test_install_sh_musl_uv_bootstrap.py
│   │   │   ├── test_install_sh_node_tarball_without_xz.py
│   │   │   ├── test_install_sh_output.py
│   │   │   ├── test_install_sh_repository_stage.py
│   │   │   ├── test_install_sh_reuse_supported_python.py
│   │   │   ├── test_install_sh_shell_path.py
│   │   │   ├── test_install_sh_termux_refusal.py
│   │   │   └── test_pm_desktop_launch_capture.py
│   │   ├── test_activation_guard.py
│   │   ├── test_agent_build.py
│   │   ├── test_appinstaller.py
│   │   ├── test_archive_inputs.py
│   │   ├── test_baked_bytecode.py
│   │   ├── test_bash_shebangs.py
│   │   ├── test_bootstrap_mirror.py
│   │   ├── test_bootstrap_pins_fragment.py
│   │   ├── test_build_skills_index_health.py
│   │   ├── test_bundle_native.py
│   │   ├── test_bundle_npm.py
│   │   ├── test_bundle_payload.py
│   │   ├── test_case_collision_check.py
│   │   ├── test_channel_build_versions.py
│   │   ├── test_check_no_tmp_literals.py
│   │   ├── test_check_profile_archive_boundary.py
│   │   ├── test_check_profile_scope_patterns.py
│   │   ├── test_check_public_surface.py
│   │   ├── test_commit_bundle_entrypoints.py
│   │   ├── test_commit_stamp_identity.py
│   │   ├── test_contributor_map.py
│   │   ├── test_desktop_build_cache.py
│   │   ├── test_desktop_cli_wrapper.py
│   │   ├── test_desktop_preparation.py
│   │   ├── test_desktop_toolchain.py
│   │   ├── test_desktop_update_target.py
│   │   ├── test_dev_sandbox.py
│   │   ├── test_dispatch_log.py
│   │   ├── test_dmgbuild_diagnostics.py
│   │   ├── test_footgun_encoding_direction.py
│   │   ├── test_footgun_subprocess_encoding.py
│   │   ├── test_fresh_source_install.py
│   │   ├── test_icon_flavors.py
│   │   ├── test_icon_generation_exit.py
│   │   ├── test_install_ps1_desktop_stage.py
│   │   ├── test_install_sh_launch_handoff.py
│   │   ├── test_install_sh_python_pin_indent.py
│   │   ├── test_install_stage_frames.py
│   │   ├── test_install_stamp_distance.py
│   │   ├── test_job_groups.py
│   │   ├── test_mint_launchers.py
│   │   ├── test_native_build.py
│   │   ├── test_payload_digests.py
│   │   ├── test_pm_build_consumers.py
│   │   ├── test_pm_runtime_bundle.py
│   │   ├── test_powershell_script_syntax.py
│   │   ├── test_release_artifacts.py
│   │   ├── test_release_build_commit.py
│   │   ├── test_release_canary_git.py
│   │   ├── test_release_changelog.py
│   │   ├── test_release_channel_build.py
│   │   ├── test_release_channels.py
│   │   ├── test_release_darwin.py
│   │   ├── test_release_docker_cli.py
│   │   ├── test_release_entrypoint.py
│   │   ├── test_release_handoff.py
│   │   ├── test_release_http_store.py
│   │   ├── test_release_r2.py
│   │   ├── test_release_revision_anchor.py
│   │   ├── test_release_sequencer.py
│   │   ├── test_release_store.py
│   │   ├── test_release_tag_sampling.py
│   │   ├── test_release_tags.py
│   │   ├── test_release_version_from_ref.py
│   │   ├── test_render_builds_binding.py
│   │   ├── test_render_builds_publication.py
│   │   ├── test_run_in_hermes_env.py
│   │   ├── test_run_tests_parallel.py
│   │   ├── test_run_tests_parallel_stdio.py
│   │   ├── test_run_tests_parallel_timeout_scaling.py
│   │   ├── test_run_tests_shell.py
│   │   ├── test_setup_toolchain.py
│   │   ├── test_smoke_nemo_relay_shared_metrics.py
│   │   ├── test_source_build_env.py
│   │   ├── test_source_driver.py
│   │   ├── test_source_update_command.py
│   │   ├── test_stable_admission.py
│   │   ├── test_stable_release.py
│   │   ├── test_stage_apt_repo.py
│   │   ├── test_termux_agent_assembly.py
│   │   ├── test_termux_assembly_permissions.py
│   │   ├── test_termux_build_driver.py
│   │   ├── test_termux_build_wheels.py
│   │   ├── test_termux_commit_identity.py
│   │   ├── test_termux_deb_version.py
│   │   ├── test_termux_launchers.py
│   │   ├── test_termux_python_linkage.py
│   │   ├── test_termux_retag_wheel.py
│   │   ├── test_termux_runtime_libs.py
│   │   ├── test_termux_update_refusal.py
│   │   ├── test_termux_wheelhouse_cache.py
│   │   ├── test_upload_summary.py
│   │   ├── test_validate_plugin_catalog.py
│   │   ├── test_verify_bootstrap_version_stamp.py
│   │   ├── test_verify_plugin_preservation.py
│   │   ├── test_verify_user_state.py
│   │   ├── test_version_stamping.py
│   │   └── test_write_install_stamp.py
│   ├── secret_sources/   # 5 files
│   │   ├── __init__.py
│   │   ├── conformance.py
│   │   ├── test_error_remediation.py
│   │   ├── test_profile_secrets.py
│   │   └── test_secret_source_registry.py
│   ├── security/   # 1 files
│   │   └── test_gitspawn_config_injection.py
│   ├── skills/   # 32 files
│   │   ├── test_authoring_standards.py
│   │   ├── test_cloudflare_temporary_deploy_skill.py
│   │   ├── test_comfyui_skill.py
│   │   ├── test_evidence_store.py
│   │   ├── test_fetch_transcript.py
│   │   ├── test_github_credential_token.py
│   │   ├── test_google_workspace_api.py
│   │   ├── test_google_workspace_credential_files.py
│   │   ├── test_google_workspace_setup.py
│   │   ├── test_google_workspace_setup_deps.py
│   │   ├── test_grounded_citations_skill.py
│   │   ├── test_har_derived_api_client_skill.py
│   │   ├── test_hyperliquid_skill.py
│   │   ├── test_live_dashboard_skill.py
│   │   ├── test_mcp_oauth_remote_gateway_skill.py
│   │   ├── test_memento_cards.py
│   │   ├── test_openclaw_migration.py
│   │   ├── test_openclaw_migration_hardening.py
│   │   ├── test_optional_skill_scripts.py
│   │   ├── test_optional_skill_self_paths.py
│   │   ├── test_product_price_monitor_skill.py
│   │   ├── test_property_listings_skill.py
│   │   ├── test_reddit_reading_skill.py
│   │   ├── test_rss_feeds_skill.py
│   │   ├── test_skill_blueprint_contracts.py
│   │   ├── test_skill_docs_contract.py
│   │   ├── test_skill_document_contracts.py
│   │   ├── test_skill_pages_match_shipped_skills.py
│   │   ├── test_telephony_skill.py
│   │   ├── test_unbroker_skill.py
│   │   ├── test_weekly_review_planning_skill.py
│   │   └── test_youtube_quiz.py
│   ├── tools/   # 750 files, 1 dirs
│   │   ├── environments/   # 2 files
│   │   │   ├── __init__.py
│   │   │   └── test_local_path_completion.py
│   │   ├── __init__.py
│   │   ├── _child_env_fixtures.py
│   │   ├── conftest.py
│   │   ├── file_ops_fakes.py
│   │   ├── test_a2a_reason_roundtrip.py
│   │   ├── test_accretion_caps.py
│   │   ├── test_allowlist_legacy_config.py
│   │   ├── test_allowlist_quoted_metachars.py
│   │   ├── test_annotate_preview_tool.py
│   │   ├── test_ansi_strip.py
│   │   ├── test_apply_layout_tool.py
│   │   ├── test_approval.py
│   │   ├── test_approval_bun_deno_eval.py
│   │   ├── test_approval_cancelled_attribution.py
│   │   ├── test_approval_config_readonly.py
│   │   ├── test_approval_deny_rules.py
│   │   ├── test_approval_gateway_wait_late_choice.py
│   │   ├── test_approval_global_flag_scan.py
│   │   ├── test_approval_grep_in_substitution.py
│   │   ├── test_approval_hook_session_id.py
│   │   ├── test_approval_interrupt.py
│   │   ├── test_approval_launchctl_performance.py
│   │   ├── test_approval_mode_parity.py
│   │   ├── test_approval_outcome_parity.py
│   │   ├── test_approval_plugin_hooks.py
│   │   ├── test_approval_timeout_overflow.py
│   │   ├── test_approval_user_summary.py
│   │   ├── test_approval_windows.py
│   │   ├── test_approved_command_clean_slate.py
│   │   ├── test_async_batch_task_failure_notice.py
│   │   ├── test_async_delegation.py
│   │   ├── test_async_delegation_failed_surface.py
│   │   ├── test_async_delegation_fd_leak.py
│   │   ├── test_async_delegation_orphan_sweep.py
│   │   ├── test_async_delegation_retirement.py
│   │   ├── test_async_delegation_stale_profile_scope.py
│   │   ├── test_audio_container.py
│   │   ├── test_base_environment.py
│   │   ├── test_binary_document_write_guard.py
│   │   ├── test_blocked_command_guidance.py
│   │   ├── test_blueprints.py
│   │   ├── test_bot_delivery_install_launcher.py
│   │   ├── test_bot_desktop_browser.py
│   │   ├── test_bot_desktop_browser_fence.py
│   │   ├── test_bot_desktop_idle.py
│   │   ├── test_bot_desktop_install.py
│   │   ├── test_bot_desktop_launcher_seed.py
│   │   ├── test_bot_desktop_launcher_xvnc.py
│   │   ├── test_bot_desktop_lease.py
│   │   ├── test_bot_desktop_placement.py
│   │   ├── test_bot_desktop_resources.py
│   │   ├── test_bot_desktop_rfb_filter_limits.py
│   │   ├── test_bot_desktop_runtime.py
│   │   ├── test_bot_desktop_thumbnail.py
│   │   ├── test_bot_dm_payload_cache.py
│   │   ├── test_bot_failure_reasons.py
│   │   ├── test_bot_live_owner_delivery.py
│   │   ├── test_bot_mode_canonical_chat_resolution.py
│   │   ├── test_bot_mode_dm.py
│   │   ├── test_bot_mode_dm_entry.py
│   │   ├── test_bot_mode_probe.py
│   │   ├── test_bot_mode_refusal_contract.py
│   │   ├── test_bot_relay.py
│   │   ├── test_bot_relay_windows_paths.py
│   │   ├── test_bot_retry_policy.py
│   │   ├── test_bot_turn_lock.py
│   │   ├── test_browser_camofox.py
│   │   ├── test_browser_camofox_auth.py
│   │   ├── test_browser_camofox_ensure_tab.py
│   │   ├── test_browser_camofox_persistence.py
│   │   ├── test_browser_camofox_private_page_guard.py
│   │   ├── test_browser_camofox_state.py
│   │   ├── test_browser_camofox_timeout.py
│   │   ├── test_browser_cdp_override.py
│   │   ├── test_browser_cdp_tool.py
│   │   ├── test_browser_cleanup.py
│   │   ├── test_browser_cloud_fallback.py
│   │   ├── test_browser_cloud_provider_cache.py
│   │   ├── test_browser_command_timeout_race.py
│   │   ├── test_browser_computer_use_profile_cache_keys.py
│   │   ├── test_browser_console.py
│   │   ├── test_browser_console_ssrf.py
│   │   ├── test_browser_env_loopback_no_proxy.py
│   │   ├── test_browser_eval_shim_args.py
│   │   ├── test_browser_eval_ssrf.py
│   │   ├── test_browser_eval_supervisor_path.py
│   │   ├── test_browser_extension_router.py
│   │   ├── test_browser_extension_router_wiring.py
│   │   ├── test_browser_get_images_ssrf.py
│   │   ├── test_browser_hardening.py
│   │   ├── test_browser_headed_mode.py
│   │   ├── test_browser_hybrid_routing.py
│   │   ├── test_browser_lightpanda.py
│   │   ├── test_browser_lightpanda_serve.py
│   │   ├── test_browser_open_timeout.py
│   │   ├── test_browser_orphan_reaper.py
│   │   ├── test_browser_pm.py
│   │   ├── test_browser_private_page_action_guard.py
│   │   ├── test_browser_process_tree.py
│   │   ├── test_browser_real_profile.py
│   │   ├── test_browser_real_profile_pin.py
│   │   ├── test_browser_secret_exfil.py
│   │   ├── test_browser_snapshot_ssrf.py
│   │   ├── test_browser_snapshot_threshold.py
│   │   ├── test_browser_ssrf_local.py
│   │   ├── test_browser_supervisor.py
│   │   ├── test_browser_supervisor_healthcheck.py
│   │   ├── test_browser_supervisor_reconnect.py
│   │   ├── test_browser_suspect_recycle.py
│   │   ├── test_browser_type_redaction.py
│   │   ├── test_browser_use_cli.py
│   │   ├── test_browser_use_harness.py
│   │   ├── test_browser_use_session_expiry.py
│   │   ├── test_browser_vault.py
│   │   ├── test_budget_config.py
│   │   ├── test_build_subprocess_env.py
│   │   ├── test_capability_fingerprint_skill_scope.py
│   │   ├── test_checkpoint_footprint_notice.py
│   │   ├── test_checkpoint_gitlinks.py
│   │   ├── test_checkpoint_manager.py
│   │   ├── test_checkpoint_path_roundtrip.py
│   │   ├── test_checkpoint_size_cap.py
│   │   ├── test_checkpoint_store_ownership.py
│   │   ├── test_clarify_gateway.py
│   │   ├── test_clarify_tool.py
│   │   ├── test_clawhub_owner_http.py
│   │   ├── test_clawhub_zip_stream.py
│   │   ├── test_cli_approval_exec_ask_leak.py
│   │   ├── test_clipboard.py
│   │   ├── test_close_preview_tool.py
│   │   ├── test_code_execution.py
│   │   ├── test_code_execution_file_rpc.py
│   │   ├── test_code_execution_hermes_home.py
│   │   ├── test_code_execution_modes.py
│   │   ├── test_code_execution_pm_runtime.py
│   │   ├── test_code_execution_windows_env.py
│   │   ├── test_code_kernel.py
│   │   ├── test_code_kernel_remote.py
│   │   ├── test_command_guards.py
│   │   ├── test_compaction_tool_refresh.py
│   │   ├── test_completed_process_results.py
│   │   ├── test_computer_use.py
│   │   ├── test_computer_use_approval_isolation.py
│   │   ├── test_computer_use_ax_walk_bound.py
│   │   ├── test_computer_use_backend_lifecycle.py
│   │   ├── test_computer_use_backend_rebind.py
│   │   ├── test_computer_use_capture_fence.py
│   │   ├── test_computer_use_capture_routing.py
│   │   ├── test_computer_use_capture_self_window.py
│   │   ├── test_computer_use_cua_0_10_permissions.py
│   │   ├── test_computer_use_cua_0_9.py
│   │   ├── test_computer_use_cua_backend_linux.py
│   │   ├── test_computer_use_cua_macos_identity.py
│   │   ├── test_computer_use_delivery_ladder.py
│   │   ├── test_computer_use_display_count_guard.py
│   │   ├── test_computer_use_doctor_stale_units.py
│   │   ├── test_computer_use_empty_discovery_diagnosis.py
│   │   ├── test_computer_use_fullscreen_capture.py
│   │   ├── test_computer_use_input_target_guard.py
│   │   ├── test_computer_use_native_platform.py
│   │   ├── test_computer_use_null_pid_windows.py
│   │   ├── test_computer_use_placeholder_ids.py
│   │   ├── test_computer_use_screenshot_dedup.py
│   │   ├── test_computer_use_vision_routing.py
│   │   ├── test_computer_use_zero_bounds.py
│   │   ├── test_config_null_guard.py
│   │   ├── test_connector_bridge_wiring.py
│   │   ├── test_connector_dispatch_policy.py
│   │   ├── test_connector_local_batches.py
│   │   ├── test_connector_names.py
│   │   ├── test_connector_session_scope.py
│   │   ├── test_connectors_catalog.py
│   │   ├── test_connectors_contract.py
│   │   ├── test_connectors_gateway_client.py
│   │   ├── test_connectors_gateway_merge.py
│   │   ├── test_connectors_gateway_wire.py
│   │   ├── test_connectors_live.py
│   │   ├── test_connectors_managed.py
│   │   ├── test_connectors_mcp.py
│   │   ├── test_connectors_operation.py
│   │   ├── test_connectors_tool.py
│   │   ├── test_container_cwd_sanitize.py
│   │   ├── test_credential_files.py
│   │   ├── test_credential_pool_env_fallback.py
│   │   ├── test_cron_approval_mode.py
│   │   ├── test_cron_not_interactive.py
│   │   ├── test_cron_prompt_injection.py
│   │   ├── test_cronjob_job_args.py
│   │   ├── test_cronjob_run_background.py
│   │   ├── test_cronjob_run_delivery_notice.py
│   │   ├── test_cronjob_run_immediate.py
│   │   ├── test_cronjob_run_primary_routed.py
│   │   ├── test_cronjob_tools.py
│   │   ├── test_cross_profile_guard.py
│   │   ├── test_daemon_pool.py
│   │   ├── test_daytona_environment.py
│   │   ├── test_debug_helpers.py
│   │   ├── test_deferral_fixes.py
│   │   ├── test_delegate.py
│   │   ├── test_delegate_apiserver_background.py
│   │   ├── test_delegate_batch_tag.py
│   │   ├── test_delegate_batch_validation.py
│   │   ├── test_delegate_capability_inheritance.py
│   │   ├── test_delegate_capacity_interrupt.py
│   │   ├── test_delegate_child_cache_ttl.py
│   │   ├── test_delegate_child_compression_cap.py
│   │   ├── test_delegate_child_transcript_release.py
│   │   ├── test_delegate_composite_toolsets.py
│   │   ├── test_delegate_control_actions.py
│   │   ├── test_delegate_cost_footer.py
│   │   ├── test_delegate_cron_sync_fallback.py
│   │   ├── test_delegate_depth_prompt.py
│   │   ├── test_delegate_external_provider.py
│   │   ├── test_delegate_failure_copy.py
│   │   ├── test_delegate_fallback_matrix.py
│   │   ├── test_delegate_group_schema.py
│   │   ├── test_delegate_images.py
│   │   ├── test_delegate_interrupted_partial_output.py
│   │   ├── test_delegate_kanban_isolation.py
│   │   ├── test_delegate_late_child_inherits_stop.py
│   │   ├── test_delegate_liveness_timeout.py
│   │   ├── test_delegate_native_vision.py
│   │   ├── test_delegate_output_schema.py
│   │   ├── test_delegate_parallel_interrupt_join.py
│   │   ├── test_delegate_request_overrides.py
│   │   ├── test_delegate_stale_wait_release.py
│   │   ├── test_delegate_subagent_timeout_diagnostic.py
│   │   ├── test_delegate_summary_budget.py
│   │   ├── test_delegate_sync_failure_echo_policy.py
│   │   ├── test_delegate_timeout_cleanup.py
│   │   ├── test_delegate_toolset_scope.py
│   │   ├── test_delegation_live_log.py
│   │   ├── test_delegation_recovery_diagnostics.py
│   │   ├── test_denial_circuit_breaker.py
│   │   ├── test_desktop_tools_diet.py
│   │   ├── test_desktop_ui.py
│   │   ├── test_discord_send_message_caption.py
│   │   ├── test_discord_tool.py
│   │   ├── test_display_toggles.py
│   │   ├── test_docker_cgroup_limits.py
│   │   ├── test_docker_config_migrate.py
│   │   ├── test_docker_daemon_redirect.py
│   │   ├── test_docker_environment.py
│   │   ├── test_docker_find.py
│   │   ├── test_docker_mounted_host_session_cwd.py
│   │   ├── test_docker_network_config.py
│   │   ├── test_docker_orphan_reaper_integration.py
│   │   ├── test_docker_rebootstrap_nous_session.py
│   │   ├── test_docker_session_isolation.py
│   │   ├── test_docker_teardown_drain.py
│   │   ├── test_docker_windows_cwd_mount.py
│   │   ├── test_drain_fd_windows.py
│   │   ├── test_drive_preview_tool.py
│   │   ├── test_ensure_task_env.py
│   │   ├── test_env_passthrough.py
│   │   ├── test_env_probe.py
│   │   ├── test_execute_code_approval_cluster.py
│   │   ├── test_execute_code_lifecycle_guard_deadline.py
│   │   ├── test_execute_helper_contract.py
│   │   ├── test_execution_flag_detection.py
│   │   ├── test_fal_common.py
│   │   ├── test_fal_sdk.py
│   │   ├── test_file_operations.py
│   │   ├── test_file_operations_delete.py
│   │   ├── test_file_operations_edge_cases.py
│   │   ├── test_file_ops_cwd_tracking.py
│   │   ├── test_file_ops_env_not_ready.py
│   │   ├── test_file_ops_single_roundtrip.py
│   │   ├── test_file_read_guards.py
│   │   ├── test_file_staleness.py
│   │   ├── test_file_state_registry.py
│   │   ├── test_file_sync.py
│   │   ├── test_file_sync_back.py
│   │   ├── test_file_sync_sigint.py
│   │   ├── test_file_sync_upload_snapshot.py
│   │   ├── test_file_tools.py
│   │   ├── test_file_tools_container_config.py
│   │   ├── test_file_tools_cwd_resolution.py
│   │   ├── test_file_tools_live.py
│   │   ├── test_file_tools_plugin_container_cwd.py
│   │   ├── test_file_tools_tilde_profile.py
│   │   ├── test_file_write_safety.py
│   │   ├── test_file_write_surrogate_roundtrip.py
│   │   ├── test_find_shell.py
│   │   ├── test_finite_delegation_outcomes.py
│   │   ├── test_focus_pane_tool.py
│   │   ├── test_fuzzy_match.py
│   │   ├── test_gateway_cwd_contract.py
│   │   ├── test_generation_source_confinement.py
│   │   ├── test_git_consumer_environment.py
│   │   ├── test_gnu_long_option_abbreviation_bypass.py
│   │   ├── test_hardline_blocklist.py
│   │   ├── test_hardline_escaped_quote_state.py
│   │   ├── test_hermes_subprocess_env.py
│   │   ├── test_homeassistant_tool.py
│   │   ├── test_hook_output_spill.py
│   │   ├── test_hub_lock_non_utf8.py
│   │   ├── test_image_generate_schema.py
│   │   ├── test_image_generation.py
│   │   ├── test_image_generation_artifacts.py
│   │   ├── test_image_generation_env.py
│   │   ├── test_image_generation_image_to_image.py
│   │   ├── test_image_generation_interrupt.py
│   │   ├── test_image_generation_managed.py
│   │   ├── test_image_generation_plugin_dispatch.py
│   │   ├── test_image_source.py
│   │   ├── test_init_session_cwd_respect.py
│   │   ├── test_interrupt.py
│   │   ├── test_interrupted_command_cwd.py
│   │   ├── test_kanban_comment_injection.py
│   │   ├── test_kanban_complete_parents_tool.py
│   │   ├── test_kanban_descendant_scope.py
│   │   ├── test_kanban_persisted_identity.py
│   │   ├── test_kanban_provenance.py
│   │   ├── test_kanban_redaction.py
│   │   ├── test_kanban_tools.py
│   │   ├── test_kanban_toolset_opt_in.py
│   │   ├── test_kanban_unknown_arguments.py
│   │   ├── test_kill_verify_tree_death.py
│   │   ├── test_known_file_write_baseline.py
│   │   ├── test_launchctl_guard_diagnostic.py
│   │   ├── test_lazy_deps_runtime.py
│   │   ├── test_line_ending_preservation.py
│   │   ├── test_live_env_cwd_override_sanitize.py
│   │   ├── test_llm_content_none_guard.py
│   │   ├── test_local_background_child_hang.py
│   │   ├── test_local_cwd_permission_fallback.py
│   │   ├── test_local_env_blocklist.py
│   │   ├── test_local_env_bot_desktop.py
│   │   ├── test_local_env_cwd_recovery.py
│   │   ├── test_local_env_relative_cwd.py
│   │   ├── test_local_env_session_leak.py
│   │   ├── test_local_env_windows_msys.py
│   │   ├── test_local_interrupt_cleanup.py
│   │   ├── test_local_setsid_descendant_sweep.py
│   │   ├── test_local_shell_init.py
│   │   ├── test_local_temp_dir.py
│   │   ├── test_macos_protected_search.py
│   │   ├── test_managed_browserbase_and_modal.py
│   │   ├── test_managed_media_gateways.py
│   │   ├── test_managed_modal_environment.py
│   │   ├── test_managed_tool_gateway.py
│   │   ├── test_mcp_app_gate.py
│   │   ├── test_mcp_bridge_single_failure.py
│   │   ├── test_mcp_cancelled_error_propagation.py
│   │   ├── test_mcp_capability_gating.py
│   │   ├── test_mcp_cimd.py
│   │   ├── test_mcp_circuit_breaker.py
│   │   ├── test_mcp_client_cert.py
│   │   ├── test_mcp_config_change_rebind.py
│   │   ├── test_mcp_config_whitespace_warning.py
│   │   ├── test_mcp_connect_secret_scope.py
│   │   ├── test_mcp_dashboard_oauth.py
│   │   ├── test_mcp_death_supervisor.py
│   │   ├── test_mcp_device_flow.py
│   │   ├── test_mcp_dynamic_discovery.py
│   │   ├── test_mcp_elicitation.py
│   │   ├── test_mcp_empty_error_message.py
│   │   ├── test_mcp_enabled_reader.py
│   │   ├── test_mcp_failure_classification.py
│   │   ├── test_mcp_google_offline_access.py
│   │   ├── test_mcp_http_body_cap.py
│   │   ├── test_mcp_http_proxy.py
│   │   ├── test_mcp_identity_header.py
│   │   ├── test_mcp_image_content.py
│   │   ├── test_mcp_initial_connect_shutdown.py
│   │   ├── test_mcp_invalid_url.py
│   │   ├── test_mcp_lazy_start.py
│   │   ├── test_mcp_list_pagination.py
│   │   ├── test_mcp_liveness.py
│   │   ├── test_mcp_liveness_catalog.py
│   │   ├── test_mcp_loop_profile_override.py
│   │   ├── test_mcp_multiplex_connection_keys.py
│   │   ├── test_mcp_node_abi.py
│   │   ├── test_mcp_npx_cached_bin.py
│   │   ├── test_mcp_oauth.py
│   │   ├── test_mcp_oauth_bidirectional.py
│   │   ├── test_mcp_oauth_callback_latch.py
│   │   ├── test_mcp_oauth_cold_load_expiry.py
│   │   ├── test_mcp_oauth_discovery_requests.py
│   │   ├── test_mcp_oauth_integration.py
│   │   ├── test_mcp_oauth_issuer_binding.py
│   │   ├── test_mcp_oauth_issuer_origin.py
│   │   ├── test_mcp_oauth_manager.py
│   │   ├── test_mcp_oauth_metadata.py
│   │   ├── test_mcp_oauth_missing_iss.py
│   │   ├── test_mcp_oauth_stdin_console.py
│   │   ├── test_mcp_oauth_user_agent.py
│   │   ├── test_mcp_park_log_dedupe.py
│   │   ├── test_mcp_parked_probe_no_browser.py
│   │   ├── test_mcp_parked_probe_skips_disabled.py
│   │   ├── test_mcp_parked_self_probe.py
│   │   ├── test_mcp_poll_loop_oom_integration.py
│   │   ├── test_mcp_preflight_content_type.py
│   │   ├── test_mcp_probe.py
│   │   ├── test_mcp_protocol_negotiation.py
│   │   ├── test_mcp_rapid_drop_budget.py
│   │   ├── test_mcp_reconcile_with_config.py
│   │   ├── test_mcp_reconnect_log_hygiene.py
│   │   ├── test_mcp_reconnect_retry_reset.py
│   │   ├── test_mcp_reconnect_signal.py
│   │   ├── test_mcp_register_wakes_stale.py
│   │   ├── test_mcp_resource_content.py
│   │   ├── test_mcp_result_size_limit.py
│   │   ├── test_mcp_schema_cache.py
│   │   ├── test_mcp_schema_cache_ttl.py
│   │   ├── test_mcp_server_log_notifications.py
│   │   ├── test_mcp_server_reconnecting_predicate.py
│   │   ├── test_mcp_shared_connection_resolved_identity.py
│   │   ├── test_mcp_sse_fallback.py
│   │   ├── test_mcp_sse_transport.py
│   │   ├── test_mcp_stability.py
│   │   ├── test_mcp_startup_summary_names_failures.py
│   │   ├── test_mcp_stderr_lifecycle.py
│   │   ├── test_mcp_stdio_children_dead.py
│   │   ├── test_mcp_stdio_dead_reconnect.py
│   │   ├── test_mcp_stdio_encoding_handler.py
│   │   ├── test_mcp_stdio_fastfail_reconnect.py
│   │   ├── test_mcp_stdio_init_timeout.py
│   │   ├── test_mcp_streamable_http_arity.py
│   │   ├── test_mcp_structured_content.py
│   │   ├── test_mcp_timeout_resolution.py
│   │   ├── test_mcp_tool.py
│   │   ├── test_mcp_tool_401_handling.py
│   │   ├── test_mcp_tool_errors.py
│   │   ├── test_mcp_tool_issue_948.py
│   │   ├── test_mcp_tool_session_expired.py
│   │   ├── test_mcp_transport_group_reconnect.py
│   │   ├── test_mcp_trust_gating.py
│   │   ├── test_mcp_utility_capability_gating.py
│   │   ├── test_mcp_windows_orphan_fix.py
│   │   ├── test_media_caption_split.py
│   │   ├── test_memory_tool.py
│   │   ├── test_memory_tool_import_fallback.py
│   │   ├── test_memory_tool_schema.py
│   │   ├── test_microsoft_graph_auth.py
│   │   ├── test_microsoft_graph_client.py
│   │   ├── test_modal_bulk_upload.py
│   │   ├── test_modal_sandbox_fixes.py
│   │   ├── test_modal_snapshot_isolation.py
│   │   ├── test_model_tools.py
│   │   ├── test_multiplex_tool_cache_scope.py
│   │   ├── test_multiplex_tool_credential_scope.py
│   │   ├── test_multiplex_tool_memo_scope.py
│   │   ├── test_multiplex_turn_parity.py
│   │   ├── test_notebook_recovery_path.py
│   │   ├── test_notify_on_complete.py
│   │   ├── test_oneshot_completion_linger.py
│   │   ├── test_open_preview_tool.py
│   │   ├── test_osv_check.py
│   │   ├── test_parse_env_var.py
│   │   ├── test_patch_already_applied.py
│   │   ├── test_patch_multimatch_locations.py
│   │   ├── test_patch_parser.py
│   │   ├── test_patch_v4a_gate.py
│   │   ├── test_patch_ws_diagnosis.py
│   │   ├── test_permanent_allowlist_reconcile.py
│   │   ├── test_persist_on_release.py
│   │   ├── test_pgid_starttime_drift.py
│   │   ├── test_plugin_guard.py
│   │   ├── test_plugin_guard_block_reason.py
│   │   ├── test_plugin_skills.py
│   │   ├── test_pr_6656_regressions.py
│   │   ├── test_pre_transcription_hook.py
│   │   ├── test_preview_scope_gate.py
│   │   ├── test_process_checkpoint_readopt.py
│   │   ├── test_process_heartbeat.py
│   │   ├── test_process_registry.py
│   │   ├── test_process_registry_lazy_restore.py
│   │   ├── test_process_registry_list_exit.py
│   │   ├── test_process_registry_owner_chain.py
│   │   ├── test_process_registry_windows_live.py
│   │   ├── test_process_registry_write_stdin_surrogates.py
│   │   ├── test_process_schema_diet.py
│   │   ├── test_process_wait_clarity.py
│   │   ├── test_profile_gate_env_isolation.py
│   │   ├── test_profile_gate_env_shape.py
│   │   ├── test_project_tools.py
│   │   ├── test_pty_query_responder.py
│   │   ├── test_react_to_message_tool.py
│   │   ├── test_read_binary_type_disclosure.py
│   │   ├── test_read_extract.py
│   │   ├── test_read_file_schema_gating.py
│   │   ├── test_read_file_utf8_binary_regression.py
│   │   ├── test_read_loop_detection.py
│   │   ├── test_read_past_eof_note.py
│   │   ├── test_read_preview_tool.py
│   │   ├── test_read_shell_line_clamp.py
│   │   ├── test_read_special_file_guard.py
│   │   ├── test_read_unicode_filename_retry.py
│   │   ├── test_read_window_tool.py
│   │   ├── test_refresh_agent_mcp_tools.py
│   │   ├── test_registry.py
│   │   ├── test_remote_binary_write_guard.py
│   │   ├── test_removed_backend_migration.py
│   │   ├── test_request_tool_approval.py
│   │   ├── test_resolve_path.py
│   │   ├── test_restored_delegation_ownership.py
│   │   ├── test_rollback_all_directories.py
│   │   ├── test_safe_getcwd_permission_error.py
│   │   ├── test_sandbox_failure_hints.py
│   │   ├── test_schema_boolean_required.py
│   │   ├── test_schema_sanitizer.py
│   │   ├── test_search_auto_multiline.py
│   │   ├── test_search_budget_truncation.py
│   │   ├── test_search_error_guard.py
│   │   ├── test_search_files_cpu_windows.py
│   │   ├── test_search_files_engine_selection.py
│   │   ├── test_search_giant_line_containment.py
│   │   ├── test_search_hidden_dirs.py
│   │   ├── test_search_native_rg.py
│   │   ├── test_search_zero_match_and_multipath.py
│   │   ├── test_self_repo_guard.py
│   │   ├── test_send_message_cross_loop.py
│   │   ├── test_send_message_missing_platforms.py
│   │   ├── test_send_message_multiplex_profile_adapter.py
│   │   ├── test_send_message_plugin_extensibility.py
│   │   ├── test_send_message_react.py
│   │   ├── test_send_message_relay_target_authz.py
│   │   ├── test_send_message_slack.py
│   │   ├── test_send_message_surrogate_sanitization.py
│   │   ├── test_send_message_target_parse.py
│   │   ├── test_send_message_telegram_proxy.py
│   │   ├── test_send_message_tool.py
│   │   ├── test_session_cwd_store.py
│   │   ├── test_session_search.py
│   │   ├── test_shared_container_task_id.py
│   │   ├── test_shell_arg_transport.py
│   │   ├── test_shell_bypass_denylist.py
│   │   ├── test_signal_media.py
│   │   ├── test_single_query_approval_mode.py
│   │   ├── test_singularity_persistent_overlay.py
│   │   ├── test_singularity_preflight.py
│   │   ├── test_skill_bundle_provenance.py
│   │   ├── test_skill_create_dir.py
│   │   ├── test_skill_env_passthrough.py
│   │   ├── test_skill_improvements.py
│   │   ├── test_skill_ledger.py
│   │   ├── test_skill_ledger_delta.py
│   │   ├── test_skill_linter.py
│   │   ├── test_skill_manage_batch.py
│   │   ├── test_skill_manage_schema_diet.py
│   │   ├── test_skill_manager_tool.py
│   │   ├── test_skill_pending_diff_batch.py
│   │   ├── test_skill_provenance.py
│   │   ├── test_skill_provenance_external.py
│   │   ├── test_skill_size_limits.py
│   │   ├── test_skill_usage.py
│   │   ├── test_skill_view_dedup.py
│   │   ├── test_skill_view_traversal.py
│   │   ├── test_skillevaluator_scan.py
│   │   ├── test_skills_ast_audit.py
│   │   ├── test_skills_guard.py
│   │   ├── test_skills_guard_agent_config.py
│   │   ├── test_skills_hub.py
│   │   ├── test_skills_hub_browse_sh.py
│   │   ├── test_skills_hub_clawhub.py
│   │   ├── test_skills_list_modified_diff.py
│   │   ├── test_skills_runtime_cache.py
│   │   ├── test_skills_sync.py
│   │   ├── test_skills_sync_client.py
│   │   ├── test_skills_tool.py
│   │   ├── test_skills_tool_discovery_cache.py
│   │   ├── test_skills_tool_profile_scope.py
│   │   ├── test_slack_send_message_media.py
│   │   ├── test_slash_confirm.py
│   │   ├── test_smart_approval_injection.py
│   │   ├── test_smart_approval_policy.py
│   │   ├── test_snapshot_multiline_session_env_injection.py
│   │   ├── test_snapshot_session_id_leak.py
│   │   ├── test_spawn_site_child_env.py
│   │   ├── test_spill_safety.py
│   │   ├── test_spotify_client.py
│   │   ├── test_ssh_bulk_upload.py
│   │   ├── test_ssh_environment.py
│   │   ├── test_ssh_remote_cwd.py
│   │   ├── test_stage2_hook_api_server_keygen.py
│   │   ├── test_stage2_hook_nous_routing_env.py
│   │   ├── test_stage2_hook_seed_one_symlinks.py
│   │   ├── test_stage2_hook_symlink_chown.py
│   │   ├── test_startup_latency_regressions.py
│   │   ├── test_strict_provider_selection.py
│   │   ├── test_stt_cloud_trim.py
│   │   ├── test_stt_idle_unload.py
│   │   ├── test_stt_language_resolution.py
│   │   ├── test_stt_resolution_passive.py
│   │   ├── test_stt_silence_hallucinations.py
│   │   ├── test_subagent_process_handoff.py
│   │   ├── test_subagent_steer.py
│   │   ├── test_subagent_sudo_prompt.py
│   │   ├── test_subagent_worktree.py
│   │   ├── test_subprocess_home_isolation.py
│   │   ├── test_subprocess_stdin_guard.py
│   │   ├── test_subprocess_utf8_encoding.py
│   │   ├── test_sync_back_backends.py
│   │   ├── test_telegram_send_message_caption.py
│   │   ├── test_telegram_send_message_video_metadata.py
│   │   ├── test_terminal_backend_unavailable_reason.py
│   │   ├── test_terminal_bounded_execute.py
│   │   ├── test_terminal_compound_background.py
│   │   ├── test_terminal_config_env_sync.py
│   │   ├── test_terminal_cwd_echo.py
│   │   ├── test_terminal_degraded_mode.py
│   │   ├── test_terminal_env_bridge.py
│   │   ├── test_terminal_environment_recreated_notice.py
│   │   ├── test_terminal_error_redaction.py
│   │   ├── test_terminal_exit_semantics.py
│   │   ├── test_terminal_foreground_timeout_cap.py
│   │   ├── test_terminal_heredoc_background_guard.py
│   │   ├── test_terminal_hints.py
│   │   ├── test_terminal_macos_open.py
│   │   ├── test_terminal_none_command_guard.py
│   │   ├── test_terminal_output_transform_hook.py
│   │   ├── test_terminal_pre_guard_deadline.py
│   │   ├── test_terminal_requirements.py
│   │   ├── test_terminal_sandbox_builder_dispatch.py
│   │   ├── test_terminal_scope_multiplex.py
│   │   ├── test_terminal_self_repo_guard.py
│   │   ├── test_terminal_signal_exit.py
│   │   ├── test_terminal_task_cwd.py
│   │   ├── test_terminal_timeout_output.py
│   │   ├── test_terminal_tool.py
│   │   ├── test_terminal_tool_exception_redaction.py
│   │   ├── test_terminal_tool_pty_fallback.py
│   │   ├── test_terminal_tool_requirements.py
│   │   ├── test_terminal_truncation_spill.py
│   │   ├── test_terminal_watcher_arming.py
│   │   ├── test_terminal_yield_to_background.py
│   │   ├── test_termux_api_detection.py
│   │   ├── test_threaded_process_handle.py
│   │   ├── test_threat_patterns.py
│   │   ├── test_timeout_transport_drain.py
│   │   ├── test_tip_tool.py
│   │   ├── test_tirith_security.py
│   │   ├── test_tirith_verdicts.py
│   │   ├── test_todo_nested.py
│   │   ├── test_todo_tool.py
│   │   ├── test_todo_tool_type_coercion.py
│   │   ├── test_tool_backend_helpers.py
│   │   ├── test_tool_output_limits.py
│   │   ├── test_tool_output_truncate.py
│   │   ├── test_tool_result_storage.py
│   │   ├── test_tool_search.py
│   │   ├── test_tool_search_context_provider.py
│   │   ├── test_tool_search_multiquery.py
│   │   ├── test_toolset_distributions.py
│   │   ├── test_toolsets.py
│   │   ├── test_tour_tool.py
│   │   ├── test_transcription.py
│   │   ├── test_transcription_command_providers.py
│   │   ├── test_transcription_deepinfra.py
│   │   ├── test_transcription_dotenv_fallback.py
│   │   ├── test_transcription_plugin_dispatch.py
│   │   ├── test_transcription_tools.py
│   │   ├── test_translate_execute_context.py
│   │   ├── test_truncation_footer_sandbox_paths.py
│   │   ├── test_tts_command_providers.py
│   │   ├── test_tts_container_repair.py
│   │   ├── test_tts_deepinfra.py
│   │   ├── test_tts_dotenv_fallback.py
│   │   ├── test_tts_gemini.py
│   │   ├── test_tts_identifier_speech.py
│   │   ├── test_tts_importers.py
│   │   ├── test_tts_instructions.py
│   │   ├── test_tts_kittentts.py
│   │   ├── test_tts_lifecycle_leases.py
│   │   ├── test_tts_long_form_chunking.py
│   │   ├── test_tts_macos_output.py
│   │   ├── test_tts_max_text_length.py
│   │   ├── test_tts_minimax_region.py
│   │   ├── test_tts_mistral.py
│   │   ├── test_tts_model_cache_lru.py
│   │   ├── test_tts_openai_config.py
│   │   ├── test_tts_opus_routing.py
│   │   ├── test_tts_output_dir_profile_scope.py
│   │   ├── test_tts_output_timestamp.py
│   │   ├── test_tts_path_traversal.py
│   │   ├── test_tts_piper.py
│   │   ├── test_tts_plugin_dispatch.py
│   │   ├── test_tts_prepare_spoken.py
│   │   ├── test_tts_pythonpath_fallback.py
│   │   ├── test_tts_requirements_passive.py
│   │   ├── test_tts_response_body_cap.py
│   │   ├── test_tts_speed.py
│   │   ├── test_tts_streaming.py
│   │   ├── test_tts_text_normalize.py
│   │   ├── test_tts_xai_speech_tags.py
│   │   ├── test_unicode_tag_strip.py
│   │   ├── test_url_safety.py
│   │   ├── test_utf16_read.py
│   │   ├── test_vercel_sandbox_environment.py
│   │   ├── test_video_analyze.py
│   │   ├── test_video_generate_schema.py
│   │   ├── test_video_generation_dispatch.py
│   │   ├── test_video_generation_dynamic_schema.py
│   │   ├── test_video_generation_tool_surface_matrix.py
│   │   ├── test_vision_history_budget.py
│   │   ├── test_vision_native_fast_path.py
│   │   ├── test_vision_region.py
│   │   ├── test_vision_scale_disclosure.py
│   │   ├── test_vision_tools.py
│   │   ├── test_voice_cli_integration.py
│   │   ├── test_voice_client_config.py
│   │   ├── test_voice_credential_pool_resolution.py
│   │   ├── test_voice_max_recording_seconds.py
│   │   ├── test_voice_mode.py
│   │   ├── test_voice_mode_playback_env_scrub.py
│   │   ├── test_voice_silence_threshold_stop.py
│   │   ├── test_voice_stop_phrase.py
│   │   ├── test_voice_thinking_sound.py
│   │   ├── test_voice_tts_echo_guard.py
│   │   ├── test_voice_wsl_pipewire.py
│   │   ├── test_wake_word.py
│   │   ├── test_wake_word_stream_recovery.py
│   │   ├── test_watch_patterns.py
│   │   ├── test_web_backend_capability_isolation.py
│   │   ├── test_web_extract_robustness.py
│   │   ├── test_web_extract_timeout.py
│   │   ├── test_web_free_fast_search.py
│   │   ├── test_web_keyless_fallback.py
│   │   ├── test_web_keyless_rescue.py
│   │   ├── test_web_managed_routing.py
│   │   ├── test_web_providers.py
│   │   ├── test_web_providers_brave_free.py
│   │   ├── test_web_providers_ddgs.py
│   │   ├── test_web_providers_searxng.py
│   │   ├── test_web_providers_xai.py
│   │   ├── test_web_result_cache.py
│   │   ├── test_web_tools_config.py
│   │   ├── test_web_tools_dict_urls.py
│   │   ├── test_web_tools_perplexity.py
│   │   ├── test_web_tools_tavily.py
│   │   ├── test_web_tools_truncate.py
│   │   ├── test_whatsapp_send_message_media.py
│   │   ├── test_windows_agent_loop_papercuts.py
│   │   ├── test_windows_native_support.py
│   │   ├── test_working_diff.py
│   │   ├── test_write_approval.py
│   │   ├── test_write_deny.py
│   │   ├── test_write_file_rewrite_hint.py
│   │   ├── test_write_file_syntax_gate.py
│   │   ├── test_write_verification.py
│   │   ├── test_x_search_tool.py
│   │   ├── test_xai_http_credentials.py
│   │   ├── test_xai_http_storage.py
│   │   ├── test_xlsx_phonetic_text.py
│   │   ├── test_yolo_mode.py
│   │   └── test_zombie_process_cleanup.py
│   ├── tui_gateway/   # 267 files, 1 dirs
│   │   ├── contracts/   # 3 files
│   │   │   ├── __init__.py
│   │   │   ├── test_generated.py
│   │   │   └── test_profile_rename_history.py
│   │   ├── __init__.py
│   │   ├── _compute_host_frames.py
│   │   ├── conftest.py
│   │   ├── test_approval_cancelled_on_reap.py
│   │   ├── test_attach_does_not_wait_for_agent.py
│   │   ├── test_auto_continue.py
│   │   ├── test_backend_dir_entries_preconfirmed.py
│   │   ├── test_backend_heartbeat.py
│   │   ├── test_background_thread_profile_scope.py
│   │   ├── test_billing_rpc.py
│   │   ├── test_bot_live_owner_delivery.py
│   │   ├── test_bot_mode_silence_delivery.py
│   │   ├── test_bot_relay_methods.py
│   │   ├── test_branch_system_prompt.py
│   │   ├── test_busy_compression_demotion.py
│   │   ├── test_change_watcher.py
│   │   ├── test_change_watcher_sessions.py
│   │   ├── test_closed_session_turn_lease.py
│   │   ├── test_codex_app_server_live_events.py
│   │   ├── test_cold_start_gil_stall.py
│   │   ├── test_command_description_fidelity.py
│   │   ├── test_compaction_status.py
│   │   ├── test_composite_carrier_rewind.py
│   │   ├── test_compress_lock_skip.py
│   │   ├── test_compress_session_cwd.py
│   │   ├── test_compression_config_hot_reload.py
│   │   ├── test_compute_host.py
│   │   ├── test_compute_host_borrowed_lease.py
│   │   ├── test_compute_host_late_compress_ack.py
│   │   ├── test_compute_host_pending_model_switch.py
│   │   ├── test_compute_host_phase1.py
│   │   ├── test_compute_host_routed_secret_hydration.py
│   │   ├── test_compute_host_turn_protocol.py
│   │   ├── test_config_profile_scope.py
│   │   ├── test_config_set_display_toggles.py
│   │   ├── test_config_set_session_profile_scope.py
│   │   ├── test_config_set_voice_chat_mode.py
│   │   ├── test_connector_operation_e2e.py
│   │   ├── test_connector_operation_rpc.py
│   │   ├── test_container_backend_workdir.py
│   │   ├── test_context_local_slash.py
│   │   ├── test_credit_producer_suppression.py
│   │   ├── test_cross_process_orphan_ownership.py
│   │   ├── test_custom_provider_session_persistence.py
│   │   ├── test_default_profile_session_name.py
│   │   ├── test_deferred_lease_reaper.py
│   │   ├── test_deferred_model_history.py
│   │   ├── test_deferred_model_switch_confirm.py
│   │   ├── test_delegation_session_lifecycle.py
│   │   ├── test_desktop_session_login_identity.py
│   │   ├── test_desktop_session_row_git_meta.py
│   │   ├── test_diagnostic_notification_presentation.py
│   │   ├── test_diagnostic_turn_end_to_end.py
│   │   ├── test_diagnostics_share_nous.py
│   │   ├── test_display_methods.py
│   │   ├── test_display_watch.py
│   │   ├── test_eager_multiplex_activation.py
│   │   ├── test_empty_fast_status.py
│   │   ├── test_entry_import_off_main_thread.py
│   │   ├── test_entry_inline_handler_error.py
│   │   ├── test_entry_picker_prewarm.py
│   │   ├── test_entry_rpc_stdin_cloexec.py
│   │   ├── test_entry_sys_path.py
│   │   ├── test_ephemeral_profile_override.py
│   │   ├── test_external_process_picker.py
│   │   ├── test_failed_agent_build_retry.py
│   │   ├── test_failed_turn_retention.py
│   │   ├── test_fallback_chain_hot_reload.py
│   │   ├── test_fast_session_scope.py
│   │   ├── test_file_attachment_allocation.py
│   │   ├── test_finalize_session_cancels_background_review.py
│   │   ├── test_finalize_session_persist.py
│   │   ├── test_first_contact_onboarding.py
│   │   ├── test_foreground_notification_snapshot.py
│   │   ├── test_free_tier_rpc.py
│   │   ├── test_gateway_owned_session_reap.py
│   │   ├── test_goal_command.py
│   │   ├── test_groups_methods.py
│   │   ├── test_groups_replication_methods.py
│   │   ├── test_gui_surface_toolsets.py
│   │   ├── test_heartbeat_tui_tick.py
│   │   ├── test_heartbeat_wakes.py
│   │   ├── test_history_inline_images.py
│   │   ├── test_hosted_room_driver_runtime.py
│   │   ├── test_hosted_room_member_activity_hook.py
│   │   ├── test_hosted_room_peer_http.py
│   │   ├── test_hosted_room_peer_transport.py
│   │   ├── test_hosted_room_prompt_fence.py
│   │   ├── test_hosted_room_server_rpc.py
│   │   ├── test_hosted_room_service.py
│   │   ├── test_hosted_room_settled_retry.py
│   │   ├── test_hosted_room_turn_slot_release.py
│   │   ├── test_hosted_room_two_gateway_scoped.py
│   │   ├── test_hud_surface_note.py
│   │   ├── test_i18n_methods.py
│   │   ├── test_image_history_display.py
│   │   ├── test_image_ref_message.py
│   │   ├── test_image_routing_stale_model.py
│   │   ├── test_init_targets_session_cwd.py
│   │   ├── test_inline_rpc_gil_starvation.py
│   │   ├── test_interim_assistant_callback.py
│   │   ├── test_interrupt_agent_loop_stopped_hook.py
│   │   ├── test_iso_certify_seam.py
│   │   ├── test_isolated_orphan_activity.py
│   │   ├── test_kanban_notify_poller.py
│   │   ├── test_launch_db_home_override_race.py
│   │   ├── test_launch_home_isolation.py
│   │   ├── test_launch_profile_scope_plugin_hooks.py
│   │   ├── test_lazy_session_regressions.py
│   │   ├── test_live_config_context_pin_mirror.py
│   │   ├── test_local_model_session_identity.py
│   │   ├── test_loop_command.py
│   │   ├── test_make_agent_personality_prompt.py
│   │   ├── test_make_agent_prefill.py
│   │   ├── test_make_agent_provider.py
│   │   ├── test_mcp_late_refresh_thread_owner.py
│   │   ├── test_mcp_oauth_cancel.py
│   │   ├── test_mcp_oauth_client_callback.py
│   │   ├── test_mcp_profile_rpcs.py
│   │   ├── test_mcp_reload_all_sessions.py
│   │   ├── test_mcp_reload_rev.py
│   │   ├── test_moa_reference_emit.py
│   │   ├── test_model_options_profile_scope.py
│   │   ├── test_model_rpc_skew_guard.py
│   │   ├── test_model_switch_marker_role.py
│   │   ├── test_model_switch_reasoning_flag.py
│   │   ├── test_multi_client_fanout.py
│   │   ├── test_multi_profile_hosting_fail_closed.py
│   │   ├── test_multi_profile_hosting_transitions.py
│   │   ├── test_none_agent_turn_guard.py
│   │   ├── test_notification_turn_release.py
│   │   ├── test_out_of_band_history_adoption.py
│   │   ├── test_pending_hidden_consumption.py
│   │   ├── test_personality_clobbers_system_prompt.py
│   │   ├── test_ping_probe.py
│   │   ├── test_plugin_inject_host.py
│   │   ├── test_plugins_manage_install.py
│   │   ├── test_plugins_manage_late_activation.py
│   │   ├── test_plugins_manage_remove.py
│   │   ├── test_plugins_manage_settings.py
│   │   ├── test_pre_agent_fallback_notice.py
│   │   ├── test_preview_action_bridge_fail_fast.py
│   │   ├── test_profile_db_readonly.py
│   │   ├── test_profile_rebuild_commit.py
│   │   ├── test_profile_shell_hooks.py
│   │   ├── test_profile_target_unavailable.py
│   │   ├── test_profile_terminal_scope_entrypoints.py
│   │   ├── test_profiles_configure.py
│   │   ├── test_profiles_configure_model_guard.py
│   │   ├── test_profiles_create_env_refs.py
│   │   ├── test_profiles_describe_secret_scope.py
│   │   ├── test_profiles_inherit_launch_model.py
│   │   ├── test_profiles_list_canonical_session.py
│   │   ├── test_profiles_list_session_field_cache.py
│   │   ├── test_profiles_list_ui_meta_cache.py
│   │   ├── test_profiles_list_worker_session.py
│   │   ├── test_profiles_toolset_pin.py
│   │   ├── test_profiles_ui_meta_cas.py
│   │   ├── test_project_tree.py
│   │   ├── test_projects_rpc.py
│   │   ├── test_prompt_accept_logging.py
│   │   ├── test_protocol.py
│   │   ├── test_provider_not_configured_code.py
│   │   ├── test_queued_prompt_persistence.py
│   │   ├── test_queued_prompt_restart_retire.py
│   │   ├── test_readiness_singleflight.py
│   │   ├── test_reaper_flush_profile_scope.py
│   │   ├── test_reasoning_config_per_model.py
│   │   ├── test_reasoning_session_scope.py
│   │   ├── test_relay_live_author.py
│   │   ├── test_resume_child_run_profile_scope.py
│   │   ├── test_resume_live_lazy_session.py
│   │   ├── test_resume_live_profile_scope.py
│   │   ├── test_resume_profile_scope.py
│   │   ├── test_resume_switched_provider_endpoint.py
│   │   ├── test_retirement_admission.py
│   │   ├── test_retirement_continuations.py
│   │   ├── test_retirement_workers.py
│   │   ├── test_review_summary_callback.py
│   │   ├── test_rollback_container_refusal.py
│   │   ├── test_routing_provenance_reopen.py
│   │   ├── test_runtime_identity.py
│   │   ├── test_secondary_profile_model_and_key.py
│   │   ├── test_secret_capture_session.py
│   │   ├── test_seeded_branch_title_routing.py
│   │   ├── test_seeded_session_create.py
│   │   ├── test_serve_exit_flush.py
│   │   ├── test_served_profile_child_env.py
│   │   ├── test_served_profile_child_env_authority.py
│   │   ├── test_session_agent_cwd.py
│   │   ├── test_session_archive_rpc.py
│   │   ├── test_session_control.py
│   │   ├── test_session_create_model_provider_guard.py
│   │   ├── test_session_cwd_follow.py
│   │   ├── test_session_cwd_profile_key.py
│   │   ├── test_session_db_ownership_teardown.py
│   │   ├── test_session_finalize_reaps_kernels.py
│   │   ├── test_session_foreign.py
│   │   ├── test_session_git_metadata_generation.py
│   │   ├── test_session_hidden_rpc.py
│   │   ├── test_session_history_codex_sidecar.py
│   │   ├── test_session_id_injection.py
│   │   ├── test_session_images_dir.py
│   │   ├── test_session_interrupt_cancels_background_review.py
│   │   ├── test_session_platform_resolution.py
│   │   ├── test_session_profile_db.py
│   │   ├── test_session_reclaim_notify.py
│   │   ├── test_session_resume_db_ownership.py
│   │   ├── test_session_resume_materializes_minted_key.py
│   │   ├── test_session_usage_account_lines.py
│   │   ├── test_shared_metrics_consent_rpc.py
│   │   ├── test_shared_metrics_slash_command_rpc.py
│   │   ├── test_shared_metrics_update_run_rpc.py
│   │   ├── test_shared_session_delivery.py
│   │   ├── test_shell_exec_security.py
│   │   ├── test_show_reasoning_display_gate.py
│   │   ├── test_skills_manage_install.py
│   │   ├── test_slash_fuzzy.py
│   │   ├── test_slash_prompt_compose_seed.py
│   │   ├── test_slash_refine_live.py
│   │   ├── test_slash_review_owner.py
│   │   ├── test_slash_worker_ansi.py
│   │   ├── test_slash_worker_mcp_discovery.py
│   │   ├── test_slash_worker_provider.py
│   │   ├── test_slash_worker_skill_refuse.py
│   │   ├── test_slash_worker_sys_path.py
│   │   ├── test_slash_worker_watchdog.py
│   │   ├── test_spawn_tree_records.py
│   │   ├── test_stale_provider_resume_live.py
│   │   ├── test_startup_orphan_sweep.py
│   │   ├── test_status_profile_home.py
│   │   ├── test_stranded_session_adoption.py
│   │   ├── test_stream_interrupt_recovery_orphan.py
│   │   ├── test_subagent_child_mirror.py
│   │   ├── test_subagent_snapshot.py
│   │   ├── test_submit_row_session_target.py
│   │   ├── test_submit_time_user_row.py
│   │   ├── test_subprocess_encoding.py
│   │   ├── test_sudo_command_context.py
│   │   ├── test_todo_state_events.py
│   │   ├── test_tools_readback_scope.py
│   │   ├── test_tour_bridge_fail_fast.py
│   │   ├── test_tui_entry_mcp_owner.py
│   │   ├── test_tui_gateway_event_replay.py
│   │   ├── test_tui_gateway_loop_noise.py
│   │   ├── test_tui_gateway_queue_on_busy.py
│   │   ├── test_tui_gateway_server.py
│   │   ├── test_tui_gateway_server_crash_history.py
│   │   ├── test_tui_gateway_ws.py
│   │   ├── test_tui_mcp_late_refresh.py
│   │   ├── test_turn_finished_failure_cause.py
│   │   ├── test_turn_payload_interim_final.py
│   │   ├── test_turn_payload_response_transformed.py
│   │   ├── test_undo_command.py
│   │   ├── test_user_messages.py
│   │   ├── test_vault_methods.py
│   │   ├── test_voice_live_delegation.py
│   │   ├── test_wait_for_mcp_discovery.py
│   │   ├── test_warning_callback_conservation.py
│   │   ├── test_ws_keepalive.py
│   │   ├── test_ws_keepalive_config.py
│   │   ├── test_ws_orphan_races.py
│   │   ├── test_ws_send_timeout.py
│   │   └── test_ws_surrogate_send.py
│   ├── verify/   # 4 files
│   │   ├── test_environment_and_runner.py
│   │   ├── test_ledger_and_nudge_integration.py
│   │   ├── test_recipes.py
│   │   └── test_verify_cmd.py
│   ├── website/   # 8 files
│   │   ├── __init__.py
│   │   ├── test_catalog_rules_mirror.py
│   │   ├── test_check_doc_links.py
│   │   ├── test_extract_plugins.py
│   │   ├── test_extract_skills.py
│   │   ├── test_fetch_plugin_stars.py
│   │   ├── test_generate_llms_txt.py
│   │   └── test_generate_skill_docs.py
│   ├── __init__.py
│   ├── conftest.py
│   ├── git_safety.py
│   ├── home_io_guard.py
│   ├── installation_launcher_fixture.py
│   ├── live_process_fixtures.py
│   ├── posix_lock_probe.py
│   ├── run_interrupt_test.py
│   ├── termux_fixtures.py
│   ├── test_agent_close_lifecycle.py
│   ├── test_atomic_json_writers_unified.py
│   ├── test_atomic_replace_symlinks.py
│   ├── test_atomic_write_fsync_dir_target.py
│   ├── test_atomic_write_text_metadata.py
│   ├── test_audit_old_updater_imports.py
│   ├── test_base_url_hostname.py
│   ├── test_basetemp_isolation.py
│   ├── test_batch_runner_checkpoint.py
│   ├── test_batch_runner_discard_resume.py
│   ├── test_batch_runner_durability.py
│   ├── test_credential_file_permissions.py
│   ├── test_dispatch_session_id.py
│   ├── test_display_hermes_home.py
│   ├── test_engines_satisfiable.py
│   ├── test_fast_safe_load.py
│   ├── test_get_tool_definitions_cache_isolation.py
│   ├── test_git_safety_boundary.py
│   ├── test_hermes_bootstrap.py
│   ├── test_hermes_constants.py
│   ├── test_hermes_home_key_cache.py
│   ├── test_hermes_home_profile_warning.py
│   ├── test_hermes_logging.py
│   ├── test_hermes_yaml.py
│   ├── test_ipv4_preference.py
│   ├── test_live_system_guard.py
│   ├── test_live_system_guard_self_test.py
│   ├── test_load_yaml_file_readonly.py
│   ├── test_log_isolation.py
│   ├── test_managed_runtime_resolution.py
│   ├── test_mcp_serve.py
│   ├── test_mini_swe_runner.py
│   ├── test_model_forces_max_completion_tokens.py
│   ├── test_model_tools_async_bridge.py
│   ├── test_no_shadowed_test_definitions.py
│   ├── test_old_updater_compat_surface.py
│   ├── test_os_marker_gating.py
│   ├── test_packaging_build_guard.py
│   ├── test_packaging_metadata.py
│   ├── test_packaging_py_modules.py
│   ├── test_platforms_marker.py
│   ├── test_project_metadata.py
│   ├── test_sanitize_tool_error.py
│   ├── test_scratch_dir.py
│   ├── test_scratch_scan_failures.py
│   ├── test_search_cjk_prefix_wildcard.py
│   ├── test_tests_tree_layout.py
│   ├── test_trajectory_compressor.py
│   ├── test_trajectory_compressor_async.py
│   ├── test_utils_atomic_roundtrip_yaml_save.py
│   ├── test_utils_atomic_writers_deleted_profile.py
│   ├── test_utils_rmtree_readonly.py
│   ├── test_utils_truthy_values.py
│   ├── test_wal_reset_repair_hint.py
│   ├── test_windows_subprocess_no_window_flags.py
│   └── test_yaml_indent_consistency.py
├── tests-js/   # 41 files, 1 dirs
│   ├── scripts/   # 7 files
│   │   ├── desktop-chat-smoke.ts
│   │   ├── desktop-smoke-process.ts
│   │   ├── desktop-smoke.test.ts
│   │   ├── desktop-transcript.test.ts
│   │   ├── launch-from-spec.test.ts
│   │   ├── mock-provider-config.ts
│   │   └── mock-server.ts
│   ├── allow-scripts-sync.test.ts
│   ├── assistant-ui-tap-compat.test.ts
│   ├── bootstrap-installer-stage-timer.test.ts
│   ├── bundle-inputs.test.mjs
│   ├── bundle-smoke-metadata.test.mjs
│   ├── desktop-builder.test.mjs
│   ├── desktop-mac-entitlements.test.ts
│   ├── desktop-mac-usage-descriptions.test.ts
│   ├── e2e-matrix-route.test.ts
│   ├── eslint.config.mjs
│   ├── freshness-metadata.test.mjs
│   ├── frontend-common.test.mjs
│   ├── generate-icons.test.mjs
│   ├── install-e2e-red-tracker.test.mjs
│   ├── install-known-failures.test.ts
│   ├── install-process-close.test.ts
│   ├── macos-bundled-helpers.test.mjs
│   ├── macos-publish-config.test.mjs
│   ├── node-deps.test.mjs
│   ├── node-engine-alignment.test.ts
│   ├── notarize.test.mjs
│   ├── package-json-lazy-deps.test.ts
│   ├── package.json
│   ├── product-builders.test.mjs
│   ├── react-dom-pair-compat.test.ts
│   ├── renderer-syntax-node.test.mjs
│   ├── setup-pm-cache.test.mjs
│   ├── setup-pm-post.test.mjs
│   ├── source-update-observer.test.mjs
│   ├── tsconfig.json
│   ├── update-ui.test.mjs
│   ├── vitest.config.ts
│   ├── window-open-policy.test.ts
│   └── windows-bundled-helpers.test.mjs
├── tools/   # 349 files, 6 dirs
│   ├── bot_desktop/   # 12 files
│   │   ├── __init__.py
│   │   ├── browser.py
│   │   ├── install.py
│   │   ├── launcher.sh
│   │   ├── lease.py
│   │   ├── placement.py
│   │   ├── resources.py
│   │   ├── rfb_filter.py
│   │   ├── runtime.py
│   │   ├── sandbox_host.py
│   │   ├── thumbnail.py
│   │   └── wallpaper.png
│   ├── computer_use/   # 14 files
│   │   ├── __init__.py
│   │   ├── backend.py
│   │   ├── cua_backend.py
│   │   ├── cua_backend_capture.py
│   │   ├── cua_backend_daemon.py
│   │   ├── cua_backend_driver.py
│   │   ├── cua_backend_input.py
│   │   ├── cua_backend_parse.py
│   │   ├── cua_backend_session.py
│   │   ├── doctor.py
│   │   ├── permissions.py
│   │   ├── schema.py
│   │   ├── tool.py
│   │   └── vision_routing.py
│   ├── connectors/   # 30 files, 2 dirs
│   │   ├── gateway/   # 8 files
│   │   │   ├── __init__.py
│   │   │   ├── bridge.py
│   │   │   ├── client.py
│   │   │   ├── config.py
│   │   │   ├── errors.py
│   │   │   ├── merge.py
│   │   │   ├── names.py
│   │   │   └── wire.py
│   │   ├── portal/   # 6 files
│   │   │   ├── __init__.py
│   │   │   ├── client.py
│   │   │   ├── errors.py
│   │   │   ├── policy.py
│   │   │   ├── tools_cache.py
│   │   │   └── wire.py
│   │   ├── __init__.py
│   │   ├── account.py
│   │   ├── catalog.py
│   │   ├── catalog_tool.py
│   │   ├── contract.py
│   │   ├── dispatch.py
│   │   ├── live.py
│   │   ├── managed.py
│   │   ├── mcp.py
│   │   ├── mcp_oauth.py
│   │   ├── operation.py
│   │   ├── run.py
│   │   ├── search.py
│   │   ├── targets.py
│   │   ├── tool.py
│   │   └── turn.py
│   ├── environments/   # 20 files
│   │   ├── __init__.py
│   │   ├── base.py
│   │   ├── base_output.py
│   │   ├── base_session_env.py
│   │   ├── base_wait.py
│   │   ├── daytona.py
│   │   ├── docker.py
│   │   ├── docker_egress.py
│   │   ├── file_sync.py
│   │   ├── local.py
│   │   ├── local_env_policy.py
│   │   ├── local_pythonpath.py
│   │   ├── managed_modal.py
│   │   ├── modal.py
│   │   ├── path_utils.py
│   │   ├── remote_common.py
│   │   ├── singularity.py
│   │   ├── ssh.py
│   │   ├── streams.py
│   │   └── vercel_sandbox.py
│   ├── neutts_samples/   # 2 files
│   │   ├── jo.txt
│   │   └── jo.wav
│   ├── wakewords/   # 2 files
│   │   ├── README.md
│   │   └── hey_hermes.tflite
│   ├── AGENTS.md
│   ├── __init__.py
│   ├── annotate_preview_tool.py
│   ├── ansi_strip.py
│   ├── apply_layout_tool.py
│   ├── approval.py
│   ├── approval_context.py
│   ├── approval_detection.py
│   ├── approval_floors.py
│   ├── approval_gateway_wait.py
│   ├── approval_human_wait.py
│   ├── approval_prompt.py
│   ├── approval_smart.py
│   ├── arg_coercion.py
│   ├── async_delegation.py
│   ├── async_delegation_recovery_hints.py
│   ├── audio_container.py
│   ├── binary_extensions.py
│   ├── blueprints.py
│   ├── bot_failure_reasons.py
│   ├── bot_live_delivery.py
│   ├── bot_mode_dm.py
│   ├── bot_mode_probe.py
│   ├── bot_relay.py
│   ├── browser_camofox.py
│   ├── browser_camofox_state.py
│   ├── browser_cdp_tool.py
│   ├── browser_dialog_tool.py
│   ├── browser_extension_router.py
│   ├── browser_lightpanda.py
│   ├── browser_supervisor.py
│   ├── browser_supervisor_dialogs.py
│   ├── browser_supervisor_frames.py
│   ├── browser_tool.py
│   ├── browser_tool_cdp.py
│   ├── browser_tool_cloud.py
│   ├── browser_tool_eval_policy.py
│   ├── browser_tool_install.py
│   ├── browser_tool_lifecycle.py
│   ├── browser_tool_lightpanda_fallback.py
│   ├── browser_tool_origin.py
│   ├── browser_tool_real_profile.py
│   ├── browser_tool_session.py
│   ├── browser_tool_snapshot.py
│   ├── browser_tool_vision.py
│   ├── browser_use_cli.py
│   ├── browser_vault_tool.py
│   ├── budget_config.py
│   ├── checkpoint_maintenance.py
│   ├── checkpoint_manager.py
│   ├── checkpoint_manager_profile_rename.py
│   ├── checkpoint_pruning.py
│   ├── clarify_gateway.py
│   ├── clarify_tool.py
│   ├── close_preview_tool.py
│   ├── close_terminal_tool.py
│   ├── code_execution_env.py
│   ├── code_execution_rpc.py
│   ├── code_execution_tool.py
│   ├── code_kernel.py
│   ├── code_kernel_remote.py
│   ├── computer_use_tool.py
│   ├── credential_files.py
│   ├── cronjob_job_args.py
│   ├── cronjob_prompt_scan.py
│   ├── cronjob_tools.py
│   ├── daemon_pool.py
│   ├── debug_helpers.py
│   ├── delegate_tool.py
│   ├── delegate_tool_child_run.py
│   ├── delegate_tool_config.py
│   ├── delegate_tool_dispatch.py
│   ├── delegate_tool_progress.py
│   ├── delegate_tool_registry.py
│   ├── delegate_tool_results.py
│   ├── delegate_tool_tasks.py
│   ├── delegate_tool_toolsets.py
│   ├── delegation_live_log.py
│   ├── delegation_output_schema.py
│   ├── desktop_ui.py
│   ├── discord_tool.py
│   ├── drive_preview_tool.py
│   ├── env_passthrough.py
│   ├── env_probe.py
│   ├── fal_common.py
│   ├── feishu_doc_tool.py
│   ├── feishu_drive_tool.py
│   ├── feishu_lark.py
│   ├── file_operations.py
│   ├── file_operations_common.py
│   ├── file_operations_lint.py
│   ├── file_operations_search.py
│   ├── file_state.py
│   ├── file_tools.py
│   ├── file_tools_paths.py
│   ├── file_tools_read_tracking.py
│   ├── file_tools_write_guards.py
│   ├── focus_pane_tool.py
│   ├── fuzzy_match.py
│   ├── homeassistant_tool.py
│   ├── hook_output_spill.py
│   ├── image_generation_catalog.py
│   ├── image_generation_managed.py
│   ├── image_generation_tool.py
│   ├── image_source.py
│   ├── interpreter_shutdown.py
│   ├── interrupt.py
│   ├── kanban_tools.py
│   ├── kanban_tools_schemas.py
│   ├── kanban_toolset_context.py
│   ├── lazy_deps.py
│   ├── managed_gateway_auth.py
│   ├── managed_tool_gateway.py
│   ├── mcp_dashboard_oauth.py
│   ├── mcp_death_supervisor.py
│   ├── mcp_liveness.py
│   ├── mcp_oauth.py
│   ├── mcp_oauth_device.py
│   ├── mcp_oauth_manager.py
│   ├── mcp_oauth_provider.py
│   ├── mcp_schema_cache.py
│   ├── mcp_tool.py
│   ├── mcp_tool_agent.py
│   ├── mcp_tool_common.py
│   ├── mcp_tool_config.py
│   ├── mcp_tool_content.py
│   ├── mcp_tool_discovery.py
│   ├── mcp_tool_errors.py
│   ├── mcp_tool_handlers.py
│   ├── mcp_tool_health.py
│   ├── mcp_tool_lifecycle.py
│   ├── mcp_tool_loop.py
│   ├── mcp_tool_node_abi.py
│   ├── mcp_tool_registration.py
│   ├── mcp_tool_sampling.py
│   ├── mcp_tool_schema.py
│   ├── mcp_tool_scope.py
│   ├── mcp_tool_server_run.py
│   ├── mcp_tool_transport.py
│   ├── memory_tool.py
│   ├── memory_tool_store.py
│   ├── microsoft_graph_auth.py
│   ├── microsoft_graph_client.py
│   ├── neutts_synth.py
│   ├── open_preview_tool.py
│   ├── openrouter_client.py
│   ├── osv_check.py
│   ├── patch_parser.py
│   ├── path_security.py
│   ├── plugin_guard.py
│   ├── plugin_guard_context.py
│   ├── preview_tool.py
│   ├── process_registry.py
│   ├── process_registry_checkpoint.py
│   ├── process_registry_notifications.py
│   ├── process_registry_results.py
│   ├── project_tools.py
│   ├── pty_query_responder.py
│   ├── react_to_message_tool.py
│   ├── read_extract.py
│   ├── read_preview_tool.py
│   ├── read_terminal_tool.py
│   ├── read_window_tool.py
│   ├── registry.py
│   ├── schema_sanitizer.py
│   ├── self_repo_guard.py
│   ├── send_message_senders.py
│   ├── send_message_targets.py
│   ├── send_message_tool.py
│   ├── session_search_tool.py
│   ├── shell_heredoc.py
│   ├── skill_ledger.py
│   ├── skill_linter.py
│   ├── skill_manager_batch.py
│   ├── skill_manager_guards.py
│   ├── skill_manager_tool.py
│   ├── skill_provenance.py
│   ├── skill_usage.py
│   ├── skillevaluator_scan.py
│   ├── skills_ast_audit.py
│   ├── skills_guard.py
│   ├── skills_hub.py
│   ├── skills_hub_clawhub.py
│   ├── skills_hub_github.py
│   ├── skills_hub_install.py
│   ├── skills_hub_models.py
│   ├── skills_hub_official.py
│   ├── skills_hub_search.py
│   ├── skills_hub_skillssh.py
│   ├── skills_hub_sources.py
│   ├── skills_sync.py
│   ├── skills_sync_bundled_ops.py
│   ├── skills_sync_client.py
│   ├── skills_sync_client_org.py
│   ├── skills_sync_client_wire.py
│   ├── skills_sync_optional.py
│   ├── skills_tool.py
│   ├── skills_tool_dedup.py
│   ├── skills_tool_plugin.py
│   ├── skills_tool_setup.py
│   ├── slash_confirm.py
│   ├── spill_safety.py
│   ├── stt_lease.py
│   ├── subagent_worktree.py
│   ├── terminal_hints.py
│   ├── terminal_scope.py
│   ├── terminal_tool.py
│   ├── terminal_tool_backends.py
│   ├── terminal_tool_background.py
│   ├── terminal_tool_config.py
│   ├── terminal_tool_guards.py
│   ├── terminal_tool_lifecycle.py
│   ├── terminal_tool_macos_open.py
│   ├── terminal_tool_result.py
│   ├── terminal_tool_sudo.py
│   ├── thread_context.py
│   ├── threat_patterns.py
│   ├── tip_tool.py
│   ├── tirith_security.py
│   ├── todo_tool.py
│   ├── tool_backend_helpers.py
│   ├── tool_labels.py
│   ├── tool_output_limits.py
│   ├── tool_output_truncate.py
│   ├── tool_result_storage.py
│   ├── tool_search.py
│   ├── tool_search_catalog.py
│   ├── tool_search_validation.py
│   ├── tour_tool.py
│   ├── transcription_audio.py
│   ├── transcription_cloud.py
│   ├── transcription_command.py
│   ├── transcription_common.py
│   ├── transcription_local.py
│   ├── transcription_tools.py
│   ├── tts_command_provider.py
│   ├── tts_streaming.py
│   ├── tts_text_normalize.py
│   ├── tts_tool.py
│   ├── tts_tool_delivery.py
│   ├── tts_tool_lifecycle.py
│   ├── tts_tool_local.py
│   ├── tts_tool_openai.py
│   ├── tts_tool_plugins.py
│   ├── tts_tool_providers.py
│   ├── tts_tool_speaker.py
│   ├── url_safety.py
│   ├── video_generation_tool.py
│   ├── vision_tools.py
│   ├── vision_tools_history_budget.py
│   ├── vision_tools_image_prep.py
│   ├── voice_client_config.py
│   ├── voice_live.py
│   ├── voice_mode.py
│   ├── voice_mode_transcript.py
│   ├── wake_word.py
│   ├── wake_word_engines.py
│   ├── web_result_cache.py
│   ├── web_tools.py
│   ├── web_tools_extract.py
│   ├── web_tools_rescue.py
│   ├── web_tools_truncate.py
│   ├── website_policy.py
│   ├── working_diff.py
│   ├── write_approval.py
│   ├── x_search_tool.py
│   ├── xai_http.py
│   ├── xai_video_tools.py
│   └── yuanbao_tools.py
├── tui_gateway/   # 102 files, 1 dirs
│   ├── contracts/   # 20 files
│   │   ├── __init__.py
│   │   ├── base.py
│   │   ├── billing_delegation_pets.py
│   │   ├── common.py
│   │   ├── config_free_tier_control.py
│   │   ├── connectors.py
│   │   ├── connectors_operation.py
│   │   ├── display.py
│   │   ├── events.py
│   │   ├── groups_bot_relay.py
│   │   ├── i18n.py
│   │   ├── liveness.py
│   │   ├── profiles_vault_complete_foreign_subagents.py
│   │   ├── projects_pets.py
│   │   ├── prompt_voice.py
│   │   ├── registry.py
│   │   ├── server_requests.py
│   │   ├── sessions.py
│   │   ├── tools_commands.py
│   │   └── tools_mcp_plugins.py
│   ├── AGENTS.md
│   ├── __init__.py
│   ├── _env.py
│   ├── _stdin_recovery.py
│   ├── agent_callbacks.py
│   ├── billing_view.py
│   ├── change_watcher.py
│   ├── compute_host.py
│   ├── compute_host_bridge.py
│   ├── connector_payload.py
│   ├── entry.py
│   ├── event_publisher.py
│   ├── event_replay.py
│   ├── git_probe.py
│   ├── host_supervisor.py
│   ├── hosted_room_driver.py
│   ├── hosted_room_member_activity.py
│   ├── hosted_room_peer_http.py
│   ├── hosted_room_peer_transport.py
│   ├── hosted_room_server_rpc.py
│   ├── hosted_room_service.py
│   ├── launch_profile_policy.py
│   ├── loop_noise.py
│   ├── mcp_oauth_sessions.py
│   ├── mcp_rpc_helpers.py
│   ├── method_ctx.py
│   ├── methods_bot_relay.py
│   ├── methods_browser.py
│   ├── methods_browser_control.py
│   ├── methods_complete.py
│   ├── methods_complete_helpers.py
│   ├── methods_config.py
│   ├── methods_config_set.py
│   ├── methods_connectors.py
│   ├── methods_connectors_account.py
│   ├── methods_display.py
│   ├── methods_display_watch.py
│   ├── methods_free_tier.py
│   ├── methods_groups.py
│   ├── methods_i18n.py
│   ├── methods_images.py
│   ├── methods_onboarding.py
│   ├── methods_profiles.py
│   ├── methods_projects.py
│   ├── methods_prompt.py
│   ├── methods_session.py
│   ├── methods_session_control.py
│   ├── methods_session_foreign.py
│   ├── methods_session_model_guard.py
│   ├── methods_shared_metrics.py
│   ├── methods_slash.py
│   ├── methods_subagents.py
│   ├── methods_tools.py
│   ├── methods_vault.py
│   ├── methods_voice.py
│   ├── model_switch.py
│   ├── onboarding_personalization.py
│   ├── plugin_inject.py
│   ├── profile_roster_cache.py
│   ├── project_tree.py
│   ├── prompt_attachments.py
│   ├── prompt_turn.py
│   ├── render.py
│   ├── rpc_dispatch.py
│   ├── server.py
│   ├── server_requests.py
│   ├── session_auto_continue.py
│   ├── session_compression.py
│   ├── session_history.py
│   ├── session_lifecycle.py
│   ├── session_notifications.py
│   ├── session_reaper.py
│   ├── session_transports.py
│   ├── session_workdir.py
│   ├── slash_fuzzy.py
│   ├── slash_worker.py
│   ├── synthetic_turn.py
│   ├── tool_progress.py
│   ├── transport.py
│   ├── turn_marker.py
│   ├── user_messages.py
│   └── ws.py
├── ui-tui/   # 536 files, 3 dirs
│   ├── packages/   # 164 files, 1 dirs
│   │   └── hermes-ink/   # 164 files, 1 dirs
│   │       ├── src/   # 157 files, 5 dirs
│   │       │   ├── bootstrap/   # 1 files
│   │       │   │   └── state.ts
│   │       │   ├── hooks/   # 2 files
│   │       │   │   ├── use-stderr.ts
│   │       │   │   └── use-stdout.ts
│   │       │   ├── ink/   # 139 files, 5 dirs
│   │       │   │   ├── components/   # 21 files
│   │       │   │   │   ├── AlternateScreen.tsx
│   │       │   │   │   ├── App.focus.test.tsx
│   │       │   │   │   ├── App.tsx
│   │       │   │   │   ├── AppContext.ts
│   │       │   │   │   ├── Box.tsx
│   │       │   │   │   ├── Button.tsx
│   │       │   │   │   ├── ClockContext.tsx
│   │       │   │   │   ├── CursorAdvanceContext.ts
│   │       │   │   │   ├── CursorDeclarationContext.ts
│   │       │   │   │   ├── ErrorOverview.tsx
│   │       │   │   │   ├── Link.tsx
│   │       │   │   │   ├── Newline.tsx
│   │       │   │   │   ├── NoSelect.tsx
│   │       │   │   │   ├── RawAnsi.tsx
│   │       │   │   │   ├── ScrollBox.tsx
│   │       │   │   │   ├── Spacer.tsx
│   │       │   │   │   ├── StdinContext.ts
│   │       │   │   │   ├── TerminalFocusContext.tsx
│   │       │   │   │   ├── TerminalSizeContext.tsx
│   │       │   │   │   ├── Text.test.ts
│   │       │   │   │   └── Text.tsx
│   │       │   │   ├── events/   # 15 files
│   │       │   │   │   ├── click-event.ts
│   │       │   │   │   ├── cmd-shortcuts.test.ts
│   │       │   │   │   ├── dispatcher.ts
│   │       │   │   │   ├── emitter.ts
│   │       │   │   │   ├── event-handlers.ts
│   │       │   │   │   ├── event.ts
│   │       │   │   │   ├── focus-event.ts
│   │       │   │   │   ├── input-event-control-chord.test.ts
│   │       │   │   │   ├── input-event.ts
│   │       │   │   │   ├── keyboard-event.ts
│   │       │   │   │   ├── mouse-event.ts
│   │       │   │   │   ├── paste-event.ts
│   │       │   │   │   ├── resize-event.ts
│   │       │   │   │   ├── terminal-event.ts
│   │       │   │   │   └── terminal-focus-event.ts
│   │       │   │   ├── hooks/   # 14 files
│   │       │   │   │   ├── use-animation-frame.ts
│   │       │   │   │   ├── use-app.ts
│   │       │   │   │   ├── use-cursor-advance.ts
│   │       │   │   │   ├── use-declared-cursor.ts
│   │       │   │   │   ├── use-external-process.ts
│   │       │   │   │   ├── use-input.ts
│   │       │   │   │   ├── use-interval.ts
│   │       │   │   │   ├── use-search-highlight.ts
│   │       │   │   │   ├── use-selection.ts
│   │       │   │   │   ├── use-stdin.ts
│   │       │   │   │   ├── use-tab-status.ts
│   │       │   │   │   ├── use-terminal-focus.ts
│   │       │   │   │   ├── use-terminal-title.ts
│   │       │   │   │   └── use-terminal-viewport.ts
│   │       │   │   ├── layout/   # 4 files
│   │       │   │   │   ├── engine.ts
│   │       │   │   │   ├── geometry.ts
│   │       │   │   │   ├── node.ts
│   │       │   │   │   └── yoga.ts
│   │       │   │   ├── termio/   # 13 files
│   │       │   │   │   ├── ansi.ts
│   │       │   │   │   ├── csi.ts
│   │       │   │   │   ├── dec.ts
│   │       │   │   │   ├── esc.ts
│   │       │   │   │   ├── host.ts
│   │       │   │   │   ├── osc.test.ts
│   │       │   │   │   ├── osc.ts
│   │       │   │   │   ├── parser.test.ts
│   │       │   │   │   ├── parser.ts
│   │       │   │   │   ├── sgr.ts
│   │       │   │   │   ├── tokenize.test.ts
│   │       │   │   │   ├── tokenize.ts
│   │       │   │   │   └── types.ts
│   │       │   │   ├── Ansi.tsx
│   │       │   │   ├── absolute-in-zero-height-box.test.tsx
│   │       │   │   ├── ansi-transition.test.ts
│   │       │   │   ├── ansi-transition.ts
│   │       │   │   ├── app-mouse-watchdog.test.ts
│   │       │   │   ├── app-mouse.test.ts
│   │       │   │   ├── app-rawmode-mouse.test.ts
│   │       │   │   ├── app-stdin-recovery.test.ts
│   │       │   │   ├── bidi.ts
│   │       │   │   ├── cache-eviction.ts
│   │       │   │   ├── clearTerminal.ts
│   │       │   │   ├── colorize.test.ts
│   │       │   │   ├── colorize.ts
│   │       │   │   ├── constants.ts
│   │       │   │   ├── cursor.ts
│   │       │   │   ├── devtools.ts
│   │       │   │   ├── dom.ts
│   │       │   │   ├── focus.ts
│   │       │   │   ├── frame.ts
│   │       │   │   ├── get-max-width.ts
│   │       │   │   ├── global.d.ts
│   │       │   │   ├── hit-test.test.ts
│   │       │   │   ├── hit-test.ts
│   │       │   │   ├── hyperlinkHover.ts
│   │       │   │   ├── ink-backpressure.test.ts
│   │       │   │   ├── ink-cursor-advance.test.ts
│   │       │   │   ├── ink-focus-redraw.test.ts
│   │       │   │   ├── ink-resize.test.ts
│   │       │   │   ├── ink.tsx
│   │       │   │   ├── instances.ts
│   │       │   │   ├── line-width-cache.ts
│   │       │   │   ├── log-update.test.ts
│   │       │   │   ├── log-update.ts
│   │       │   │   ├── lru.ts
│   │       │   │   ├── measure-element.ts
│   │       │   │   ├── measure-text.ts
│   │       │   │   ├── node-cache.ts
│   │       │   │   ├── optimizer.ts
│   │       │   │   ├── osc-response-chain.test.ts
│   │       │   │   ├── output.ts
│   │       │   │   ├── parse-keypress-drop-probe.test.ts
│   │       │   │   ├── parse-keypress-noregress.test.ts
│   │       │   │   ├── parse-keypress.test.ts
│   │       │   │   ├── parse-keypress.ts
│   │       │   │   ├── reconciler.ts
│   │       │   │   ├── render-border.test.ts
│   │       │   │   ├── render-border.ts
│   │       │   │   ├── render-node-to-output.ts
│   │       │   │   ├── render-to-screen.ts
│   │       │   │   ├── renderer.ts
│   │       │   │   ├── root.ts
│   │       │   │   ├── screen.ts
│   │       │   │   ├── searchHighlight.ts
│   │       │   │   ├── selection.test.ts
│   │       │   │   ├── selection.ts
│   │       │   │   ├── squash-text-nodes.ts
│   │       │   │   ├── stringWidth.ts
│   │       │   │   ├── styles.ts
│   │       │   │   ├── supports-hyperlinks.ts
│   │       │   │   ├── tabstops.ts
│   │       │   │   ├── terminal-background.test.ts
│   │       │   │   ├── terminal-focus-state.ts
│   │       │   │   ├── terminal-querier.ts
│   │       │   │   ├── terminal.test.ts
│   │       │   │   ├── terminal.ts
│   │       │   │   ├── termio.ts
│   │       │   │   ├── useTerminalNotification.ts
│   │       │   │   ├── warn.ts
│   │       │   │   ├── widest-line.ts
│   │       │   │   ├── wrap-text.test.ts
│   │       │   │   ├── wrap-text.ts
│   │       │   │   └── wrapAnsi.ts
│   │       │   ├── native-ts/   # 3 files, 1 dirs
│   │       │   │   └── yoga-layout/   # 3 files
│   │       │   │       ├── enums.ts
│   │       │   │       ├── index.ts
│   │       │   │       └── round-layout.test.ts
│   │       │   ├── utils/   # 11 files
│   │       │   │   ├── debug.ts
│   │       │   │   ├── earlyInput.ts
│   │       │   │   ├── env.ts
│   │       │   │   ├── envUtils.ts
│   │       │   │   ├── execFileNoThrow.test.ts
│   │       │   │   ├── execFileNoThrow.ts
│   │       │   │   ├── fullscreen.ts
│   │       │   │   ├── intl.ts
│   │       │   │   ├── log.ts
│   │       │   │   ├── semver.ts
│   │       │   │   └── sliceAnsi.ts
│   │       │   └── entry-exports.ts
│   │       ├── ambient.d.ts
│   │       ├── index.d.ts
│   │       ├── index.js
│   │       ├── package.json
│   │       ├── text-input.d.ts
│   │       ├── text-input.js
│   │       └── tsconfig.json
│   ├── scripts/   # 11 files, 1 dirs
│   │   ├── visual/   # 4 files
│   │   │   ├── paths.mjs
│   │   │   ├── render.tsx
│   │   │   ├── run.mjs
│   │   │   └── shot.mjs
│   │   ├── bench-history-scroll.tsx
│   │   ├── bench-native-history.tsx
│   │   ├── bench-streaming-md.tsx
│   │   ├── billing-fixtures.tsx
│   │   ├── i18n-export-en.ts
│   │   ├── i18n-keys.ts
│   │   └── profile-tui.mjs
│   ├── src/   # 354 files, 12 dirs
│   │   ├── __tests__/   # 135 files
│   │   │   ├── activeSessionSwitcher.test.ts
│   │   │   ├── agentControls.test.ts
│   │   │   ├── agentRoster.test.ts
│   │   │   ├── agentsCompact.test.tsx
│   │   │   ├── agentsDock.test.tsx
│   │   │   ├── agentsHydration.test.tsx
│   │   │   ├── appChromeBlockedTimers.test.tsx
│   │   │   ├── appChromeStatusRule.test.tsx
│   │   │   ├── approvalAction.test.ts
│   │   │   ├── attachments.test.ts
│   │   │   ├── billingStepUp.test.tsx
│   │   │   ├── blockLayout.test.ts
│   │   │   ├── brandingMcpCount.test.ts
│   │   │   ├── bundleNoAsyncEsmDeadlock.test.ts
│   │   │   ├── charts.test.ts
│   │   │   ├── chatBitsCatalog.test.ts
│   │   │   ├── clipboard.test.ts
│   │   │   ├── completionApply.test.ts
│   │   │   ├── composerHighlights.test.ts
│   │   │   ├── contentTables.test.ts
│   │   │   ├── createGatewayEventHandler.test.ts
│   │   │   ├── createSlashHandler.test.ts
│   │   │   ├── cursorDriftRegression.test.ts
│   │   │   ├── details.test.ts
│   │   │   ├── emoji.test.ts
│   │   │   ├── externalLink.test.ts
│   │   │   ├── forceTruecolor.test.ts
│   │   │   ├── gatewayClient.test.ts
│   │   │   ├── gatewayClientHeartbeatLiveness.test.ts
│   │   │   ├── gatewayClientKillLatch.test.ts
│   │   │   ├── gatewayRecovery.test.ts
│   │   │   ├── goalBar.test.tsx
│   │   │   ├── gracefulExit.test.ts
│   │   │   ├── i18nRuntime.test.ts
│   │   │   ├── imeVietnameseTelex.test.tsx
│   │   │   ├── inlineSlashSkill.test.ts
│   │   │   ├── inputSelectionClipboard.test.ts
│   │   │   ├── journeyCommand.test.ts
│   │   │   ├── libTextI18n.test.ts
│   │   │   ├── loaders.test.ts
│   │   │   ├── markdown.test.ts
│   │   │   ├── mathUnicode.test.ts
│   │   │   ├── memoryMonitor.test.ts
│   │   │   ├── mergeUsageStable.test.ts
│   │   │   ├── messageLine.test.ts
│   │   │   ├── messages.test.ts
│   │   │   ├── moaProgressActivity.test.ts
│   │   │   ├── modelPicker.test.ts
│   │   │   ├── modelPickerReasoning.test.ts
│   │   │   ├── orchestratorPromptSession.test.ts
│   │   │   ├── osc52.test.ts
│   │   │   ├── overlayPrimitives.test.ts
│   │   │   ├── parentLog.test.ts
│   │   │   ├── paths.test.ts
│   │   │   ├── petPane.test.tsx
│   │   │   ├── petPolling.test.ts
│   │   │   ├── platform.test.ts
│   │   │   ├── precisionWheel.test.ts
│   │   │   ├── processDock.test.tsx
│   │   │   ├── prompt.test.ts
│   │   │   ├── providers.test.ts
│   │   │   ├── queueScopeRenderer.test.tsx
│   │   │   ├── queueSubmission.test.ts
│   │   │   ├── reasoning.test.ts
│   │   │   ├── rpc.test.ts
│   │   │   ├── scroll.test.ts
│   │   │   ├── scrollBoxRendererBounds.test.ts
│   │   │   ├── slashParity.test.ts
│   │   │   ├── spawnHistoryStore.test.ts
│   │   │   ├── startupLatency.test.ts
│   │   │   ├── startupLatencyDashboard.test.ts
│   │   │   ├── stateIsolation.test.ts
│   │   │   ├── statusBarTicker.test.ts
│   │   │   ├── statusRule.test.ts
│   │   │   ├── steerCommand.test.ts
│   │   │   ├── streamingMarkdown.test.ts
│   │   │   ├── subagentTree.test.ts
│   │   │   ├── submissionCore.test.ts
│   │   │   ├── subscriptionCommand.test.ts
│   │   │   ├── subscriptionOverlay.test.tsx
│   │   │   ├── syntax.test.ts
│   │   │   ├── terminalModes.test.ts
│   │   │   ├── terminalParity.test.ts
│   │   │   ├── terminalSetup.test.ts
│   │   │   ├── termuxComposerLayout.test.ts
│   │   │   ├── text.test.ts
│   │   │   ├── textInputBurstInput.test.ts
│   │   │   ├── textInputCursorSourceOfTruth.test.ts
│   │   │   ├── textInputCut.test.ts
│   │   │   ├── textInputFastEcho.test.ts
│   │   │   ├── textInputKillLine.test.ts
│   │   │   ├── textInputLineKill.test.ts
│   │   │   ├── textInputLineNav.test.ts
│   │   │   ├── textInputPassThrough.test.ts
│   │   │   ├── textInputRedoShift.test.tsx
│   │   │   ├── textInputReturnBurst.test.ts
│   │   │   ├── textInputRightClick.test.ts
│   │   │   ├── textInputStaleParentEcho.test.tsx
│   │   │   ├── textInputSubmitClear.test.tsx
│   │   │   ├── textInputWordDelete.test.ts
│   │   │   ├── textInputWrap.test.ts
│   │   │   ├── theme.test.ts
│   │   │   ├── themeBoot.test.ts
│   │   │   ├── thinkingLiveCollapse.test.tsx
│   │   │   ├── thinkingMoaReferenceVisibility.test.tsx
│   │   │   ├── topupCommand.test.ts
│   │   │   ├── turnControllerNotice.test.ts
│   │   │   ├── turnControllerTodos.test.ts
│   │   │   ├── turnStore.test.ts
│   │   │   ├── usageCommand.test.ts
│   │   │   ├── useBatteryPoll.test.ts
│   │   │   ├── useCompletion.test.ts
│   │   │   ├── useComposerState.test.ts
│   │   │   ├── useConfigSync.test.ts
│   │   │   ├── useInputHandlers.test.ts
│   │   │   ├── useQueue.test.ts
│   │   │   ├── useSessionLifecycle.test.ts
│   │   │   ├── useSessionLifecycleStoredSid.test.ts
│   │   │   ├── useSubmission.test.ts
│   │   │   ├── useVirtualHistoryHeights.test.ts
│   │   │   ├── userMessages.test.ts
│   │   │   ├── userWidgets.test.ts
│   │   │   ├── vaultSaveLoginPrompt.test.tsx
│   │   │   ├── viewport.test.ts
│   │   │   ├── viewportStore.test.ts
│   │   │   ├── virtualHeights.test.ts
│   │   │   ├── virtualHistoryClamp.test.ts
│   │   │   ├── virtualHistoryOffsetCache.test.ts
│   │   │   ├── voiceSubmitModeRenderer.test.tsx
│   │   │   ├── wakeCommand.test.ts
│   │   │   ├── weatherApp.test.ts
│   │   │   ├── wheelAccel.test.ts
│   │   │   ├── widgetGrid.test.ts
│   │   │   ├── widgetGridComponent.test.tsx
│   │   │   └── widgetSdk.test.ts
│   │   ├── app/   # 48 files, 1 dirs
│   │   │   ├── slash/   # 12 files, 1 dirs
│   │   │   │   ├── commands/   # 8 files
│   │   │   │   │   ├── core.ts
│   │   │   │   │   ├── debug.ts
│   │   │   │   │   ├── ops.ts
│   │   │   │   │   ├── session.ts
│   │   │   │   │   ├── setup.ts
│   │   │   │   │   ├── subscription.ts
│   │   │   │   │   ├── topup.ts
│   │   │   │   │   └── wake.ts
│   │   │   │   ├── fuzzyScore.test.ts
│   │   │   │   ├── fuzzyScore.ts
│   │   │   │   ├── registry.ts
│   │   │   │   └── types.ts
│   │   │   ├── agentRoster.ts
│   │   │   ├── connectionOperationStore.ts
│   │   │   ├── createGatewayEventHandler.ts
│   │   │   ├── createServerRequestHandler.ts
│   │   │   ├── createSlashHandler.ts
│   │   │   ├── delegationStore.ts
│   │   │   ├── gatewayContext.tsx
│   │   │   ├── gatewayRecovery.ts
│   │   │   ├── goalStatus.ts
│   │   │   ├── inputSelectionStore.ts
│   │   │   ├── interfaces.ts
│   │   │   ├── overlayStore.ts
│   │   │   ├── petFlashStore.ts
│   │   │   ├── processRoster.ts
│   │   │   ├── scroll.ts
│   │   │   ├── serverRequestStore.ts
│   │   │   ├── sessionResumeView.test.ts
│   │   │   ├── sessionResumeView.ts
│   │   │   ├── setupHandoff.ts
│   │   │   ├── spawnHistoryStore.ts
│   │   │   ├── startupLatency.ts
│   │   │   ├── submissionCore.ts
│   │   │   ├── turnController.ts
│   │   │   ├── turnStore.ts
│   │   │   ├── uiStore.ts
│   │   │   ├── useBatteryPoll.ts
│   │   │   ├── useComposerState.ts
│   │   │   ├── useConfigSync.ts
│   │   │   ├── useInputHandlers.ts
│   │   │   ├── useLongRunToolCharms.ts
│   │   │   ├── useMainApp.ts
│   │   │   ├── usePet.ts
│   │   │   ├── useSessionLifecycle.ts
│   │   │   ├── useSubmission.ts
│   │   │   ├── userMessages.ts
│   │   │   └── wakeState.ts
│   │   ├── components/   # 40 files
│   │   │   ├── accordion.tsx
│   │   │   ├── activeSessionSwitcher.tsx
│   │   │   ├── agentControls.tsx
│   │   │   ├── agentsOverlay.tsx
│   │   │   ├── agentsPanel.tsx
│   │   │   ├── appChrome.tsx
│   │   │   ├── appLayout.tsx
│   │   │   ├── appOverlays.tsx
│   │   │   ├── billingOverlay.tsx
│   │   │   ├── branding.tsx
│   │   │   ├── connectionSetupOverlay.tsx
│   │   │   ├── fpsOverlay.tsx
│   │   │   ├── goalBar.tsx
│   │   │   ├── gridStreamsDemo.tsx
│   │   │   ├── gridTestOverlay.tsx
│   │   │   ├── helpHint.tsx
│   │   │   ├── journey.tsx
│   │   │   ├── loaders.tsx
│   │   │   ├── markdown.tsx
│   │   │   ├── maskedPrompt.tsx
│   │   │   ├── messageLine.tsx
│   │   │   ├── modelPicker.tsx
│   │   │   ├── overlay.tsx
│   │   │   ├── overlayControls.tsx
│   │   │   ├── overlayPrimitives.tsx
│   │   │   ├── overlayScrollbar.tsx
│   │   │   ├── petPicker.tsx
│   │   │   ├── petSprite.tsx
│   │   │   ├── pluginsHub.tsx
│   │   │   ├── prompts.tsx
│   │   │   ├── queuedMessages.tsx
│   │   │   ├── skillsHub.tsx
│   │   │   ├── streamingAssistant.tsx
│   │   │   ├── streamingMarkdown.tsx
│   │   │   ├── subscriptionOverlay.tsx
│   │   │   ├── textInput.tsx
│   │   │   ├── themed.tsx
│   │   │   ├── thinking.tsx
│   │   │   ├── todoPanel.tsx
│   │   │   └── widgetGrid.tsx
│   │   ├── config/   # 3 files
│   │   │   ├── env.ts
│   │   │   ├── limits.ts
│   │   │   └── timing.ts
│   │   ├── content/   # 7 files
│   │   │   ├── charms.ts
│   │   │   ├── faces.ts
│   │   │   ├── fortunes.ts
│   │   │   ├── hotkeys.ts
│   │   │   ├── placeholders.ts
│   │   │   ├── setup.ts
│   │   │   └── verbs.ts
│   │   ├── domain/   # 11 files
│   │   │   ├── attachments.ts
│   │   │   ├── blockLayout.ts
│   │   │   ├── composerHighlights.ts
│   │   │   ├── details.ts
│   │   │   ├── messages.ts
│   │   │   ├── paths.ts
│   │   │   ├── providers.ts
│   │   │   ├── roles.ts
│   │   │   ├── slash.ts
│   │   │   ├── usage.ts
│   │   │   └── viewport.ts
│   │   ├── hooks/   # 5 files
│   │   │   ├── useCompletion.ts
│   │   │   ├── useGitBranch.ts
│   │   │   ├── useInputHistory.ts
│   │   │   ├── useQueue.ts
│   │   │   └── useVirtualHistory.ts
│   │   ├── i18n/   # 29 files, 1 dirs
│   │   │   ├── en/   # 21 files, 1 dirs
│   │   │   │   ├── slashCmd/   # 3 files
│   │   │   │   │   ├── core.ts
│   │   │   │   │   ├── ops.ts
│   │   │   │   │   └── session.ts
│   │   │   │   ├── app.ts
│   │   │   │   ├── billing.ts
│   │   │   │   ├── chatBits.ts
│   │   │   │   ├── chrome.ts
│   │   │   │   ├── connection.ts
│   │   │   │   ├── content.ts
│   │   │   │   ├── gatewayMsg.ts
│   │   │   │   ├── hubs.ts
│   │   │   │   ├── lib.ts
│   │   │   │   ├── libText.ts
│   │   │   │   ├── overlays.ts
│   │   │   │   ├── pickers.ts
│   │   │   │   ├── secure.ts
│   │   │   │   ├── session.ts
│   │   │   │   ├── slash.ts
│   │   │   │   ├── slashCmd.ts
│   │   │   │   ├── subscription.ts
│   │   │   │   └── userMessages.ts
│   │   │   ├── en.ts
│   │   │   ├── index.ts
│   │   │   ├── keys.ts
│   │   │   ├── loader.ts
│   │   │   ├── merge.ts
│   │   │   ├── runtime.ts
│   │   │   ├── types.ts
│   │   │   └── useT.ts
│   │   ├── lib/   # 55 files
│   │   │   ├── agentRows.ts
│   │   │   ├── billingDialog.ts
│   │   │   ├── charts.ts
│   │   │   ├── circularBuffer.ts
│   │   │   ├── clipboard.ts
│   │   │   ├── color.test.ts
│   │   │   ├── color.ts
│   │   │   ├── editor.test.ts
│   │   │   ├── editor.ts
│   │   │   ├── emoji.ts
│   │   │   ├── externalCli.ts
│   │   │   ├── externalLink.ts
│   │   │   ├── forceTruecolor.ts
│   │   │   ├── fpsStore.ts
│   │   │   ├── gracefulExit.ts
│   │   │   ├── history.ts
│   │   │   ├── inputMetrics.ts
│   │   │   ├── liveProgress.test.ts
│   │   │   ├── liveProgress.ts
│   │   │   ├── mathUnicode.ts
│   │   │   ├── memory.test.ts
│   │   │   ├── memory.ts
│   │   │   ├── memoryMonitor.ts
│   │   │   ├── messages.ts
│   │   │   ├── openExternalUrl.test.ts
│   │   │   ├── openExternalUrl.ts
│   │   │   ├── osc52.ts
│   │   │   ├── parentLog.ts
│   │   │   ├── perfPane.tsx
│   │   │   ├── petPolling.ts
│   │   │   ├── platform.ts
│   │   │   ├── precisionWheel.ts
│   │   │   ├── processGlyph.ts
│   │   │   ├── prompt.ts
│   │   │   ├── reasoning.ts
│   │   │   ├── resizeCoalescer.test.ts
│   │   │   ├── resizeCoalescer.ts
│   │   │   ├── rpc.ts
│   │   │   ├── starmapPalette.ts
│   │   │   ├── subagentGlyph.ts
│   │   │   ├── subagentTree.ts
│   │   │   ├── syntax.ts
│   │   │   ├── terminalModes.ts
│   │   │   ├── terminalParity.ts
│   │   │   ├── terminalSetup.ts
│   │   │   ├── termux.ts
│   │   │   ├── text.test.ts
│   │   │   ├── text.ts
│   │   │   ├── themeBoot.ts
│   │   │   ├── todo.test.ts
│   │   │   ├── todo.ts
│   │   │   ├── viewportStore.ts
│   │   │   ├── virtualHeights.ts
│   │   │   ├── wheelAccel.ts
│   │   │   └── widgetGrid.ts
│   │   ├── protocol/   # 2 files
│   │   │   ├── interpolation.ts
│   │   │   └── paste.ts
│   │   ├── sdk/   # 11 files, 1 dirs
│   │   │   ├── apps/   # 6 files
│   │   │   │   ├── dialogTest.tsx
│   │   │   │   ├── gridTest.tsx
│   │   │   │   ├── gridTestState.ts
│   │   │   │   ├── index.ts
│   │   │   │   ├── ticker.tsx
│   │   │   │   └── weather.tsx
│   │   │   ├── host.tsx
│   │   │   ├── index.ts
│   │   │   ├── registry.ts
│   │   │   ├── types.ts
│   │   │   └── userWidgets.ts
│   │   ├── types/   # 1 files
│   │   │   └── hermes-ink.d.ts
│   │   ├── app.tsx
│   │   ├── banner.ts
│   │   ├── entry.tsx
│   │   ├── gatewayClient.ts
│   │   ├── gatewayTypes.ts
│   │   ├── theme.ts
│   │   └── types.ts
│   ├── .gitignore
│   ├── README.md
│   ├── eslint.config.mjs
│   ├── package.json
│   ├── tsconfig.build.json
│   ├── tsconfig.json
│   └── vitest.config.ts
├── web/   # 214 files, 2 dirs
│   ├── public/   # 11 files, 2 dirs
│   │   ├── fonts/   # 7 files
│   │   │   ├── Collapse-Bold.woff2
│   │   │   ├── Collapse-Regular.woff2
│   │   │   ├── Mondwest-Regular.woff2
│   │   │   ├── RulesCompressed-Medium.woff2
│   │   │   ├── RulesCompressed-Regular.woff2
│   │   │   ├── RulesExpanded-Bold.woff2
│   │   │   └── RulesExpanded-Regular.woff2
│   │   ├── fonts-terminal/   # 3 files
│   │   │   ├── JetBrainsMono-Bold.woff2
│   │   │   ├── JetBrainsMono-Italic.woff2
│   │   │   └── JetBrainsMono-Regular.woff2
│   │   └── favicon.ico
│   ├── src/   # 193 files, 8 dirs
│   │   ├── components/   # 33 files
│   │   │   ├── AuthWidget.tsx
│   │   │   ├── AutoField.tsx
│   │   │   ├── AutomationBlueprints.tsx
│   │   │   ├── ChatSessionList.tsx
│   │   │   ├── ChatSidebar.test.tsx
│   │   │   ├── ChatSidebar.tsx
│   │   │   ├── ChatWorkspacePicker.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   ├── DeleteConfirmDialog.tsx
│   │   │   ├── HermesConsoleModal.tsx
│   │   │   ├── LanguageSwitcher.tsx
│   │   │   ├── LoadErrorNotice.tsx
│   │   │   ├── Markdown.tsx
│   │   │   ├── MemoryPressureBanner.test.tsx
│   │   │   ├── MemoryPressureBanner.tsx
│   │   │   ├── ModelInfoCard.tsx
│   │   │   ├── ModelPickerDialog.tsx
│   │   │   ├── ModelReloadConfirm.tsx
│   │   │   ├── MultiplexStandaloneBanner.tsx
│   │   │   ├── OAuthLoginModal.test.tsx
│   │   │   ├── OAuthLoginModal.tsx
│   │   │   ├── OAuthProvidersCard.tsx
│   │   │   ├── PlatformsCard.tsx
│   │   │   ├── ProfileScopeBanner.tsx
│   │   │   ├── ProfileSwitcher.tsx
│   │   │   ├── ReasoningPicker.tsx
│   │   │   ├── ScheduleBuilder.tsx
│   │   │   ├── SharedMetricsConsentBanner.tsx
│   │   │   ├── SidebarFooter.tsx
│   │   │   ├── SidebarStatusStrip.tsx
│   │   │   ├── SkillEditorDialog.tsx
│   │   │   ├── ThemeSwitcher.tsx
│   │   │   └── ToolsetConfigDrawer.tsx
│   │   ├── contexts/   # 10 files
│   │   │   ├── PageHeaderProvider.tsx
│   │   │   ├── ProfileProvider.test.tsx
│   │   │   ├── ProfileProvider.tsx
│   │   │   ├── SystemActions.tsx
│   │   │   ├── page-header-context.ts
│   │   │   ├── profile-context.ts
│   │   │   ├── system-actions-context.ts
│   │   │   ├── usePageHeader.ts
│   │   │   ├── useProfileScope.ts
│   │   │   └── useSystemActions.ts
│   │   ├── hooks/   # 2 files
│   │   │   ├── useModalBehavior.ts
│   │   │   └── useSidebarStatus.ts
│   │   ├── i18n/   # 21 files
│   │   │   ├── af.ts
│   │   │   ├── ar.ts
│   │   │   ├── context.tsx
│   │   │   ├── de.ts
│   │   │   ├── define-locale.ts
│   │   │   ├── en.ts
│   │   │   ├── es.ts
│   │   │   ├── fr.ts
│   │   │   ├── ga.ts
│   │   │   ├── hu.ts
│   │   │   ├── index.ts
│   │   │   ├── it.ts
│   │   │   ├── ja.ts
│   │   │   ├── ko.ts
│   │   │   ├── pt.ts
│   │   │   ├── ru.ts
│   │   │   ├── tr.ts
│   │   │   ├── types.ts
│   │   │   ├── uk.ts
│   │   │   ├── zh-hant.ts
│   │   │   └── zh.ts
│   │   ├── lib/   # 87 files
│   │   │   ├── api-error.test.ts
│   │   │   ├── api-error.ts
│   │   │   ├── api.test.ts
│   │   │   ├── api.ts
│   │   │   ├── chat-activation.test.ts
│   │   │   ├── chat-activation.ts
│   │   │   ├── chat-sidebar-banner.test.ts
│   │   │   ├── chat-sidebar-banner.ts
│   │   │   ├── chat-sidebar-session-params.test.ts
│   │   │   ├── chat-title.test.ts
│   │   │   ├── chat-title.ts
│   │   │   ├── chat-workspaces.test.ts
│   │   │   ├── chat-workspaces.ts
│   │   │   ├── chatImagePaste.test.ts
│   │   │   ├── chatImagePaste.ts
│   │   │   ├── clipboard.test.ts
│   │   │   ├── clipboard.ts
│   │   │   ├── cron-job.test.ts
│   │   │   ├── cron-job.ts
│   │   │   ├── cron-trigger-controller.test.ts
│   │   │   ├── dashboard-auth-reload.test.ts
│   │   │   ├── dashboard-auth-reload.ts
│   │   │   ├── dashboard-flags.ts
│   │   │   ├── dashboard-modal-shell.ts
│   │   │   ├── env-state.test.ts
│   │   │   ├── env-state.ts
│   │   │   ├── events-reconnect.test.ts
│   │   │   ├── events-reconnect.ts
│   │   │   ├── eventsFeedClient.ts
│   │   │   ├── gatewayClient.test.ts
│   │   │   ├── gatewayClient.ts
│   │   │   ├── keyboard-inset.test.ts
│   │   │   ├── keyboard-inset.ts
│   │   │   ├── load-error-copy.test.ts
│   │   │   ├── load-error-copy.ts
│   │   │   ├── log-classify.test.ts
│   │   │   ├── log-classify.ts
│   │   │   ├── mcp-dashboard-oauth.test.ts
│   │   │   ├── mcp-dashboard-oauth.ts
│   │   │   ├── mcp-server-create.test.ts
│   │   │   ├── mcp-server-create.ts
│   │   │   ├── memory-provider-setup.ts
│   │   │   ├── model-picker-current.test.ts
│   │   │   ├── model-picker-current.ts
│   │   │   ├── model-picker-filter.test.ts
│   │   │   ├── model-picker-filter.ts
│   │   │   ├── nested.ts
│   │   │   ├── profile-bootstrap.test.ts
│   │   │   ├── profile-bootstrap.ts
│   │   │   ├── pty-attach-token.test.ts
│   │   │   ├── pty-attach-token.ts
│   │   │   ├── pty-close-copy.test.ts
│   │   │   ├── pty-close-copy.ts
│   │   │   ├── pty-composition.test.ts
│   │   │   ├── pty-composition.ts
│   │   │   ├── pty-focus.test.ts
│   │   │   ├── pty-focus.ts
│   │   │   ├── pty-keyboard-shortcuts.test.ts
│   │   │   ├── pty-keyboard-shortcuts.ts
│   │   │   ├── pty-mobile-input.test.ts
│   │   │   ├── pty-mobile-input.ts
│   │   │   ├── pty-reconnect.test.ts
│   │   │   ├── pty-reconnect.ts
│   │   │   ├── pty-resume-loading.test.ts
│   │   │   ├── pty-resume-loading.ts
│   │   │   ├── pty-resume-sanitizer.test.ts
│   │   │   ├── pty-resume-sanitizer.ts
│   │   │   ├── pty-scroll.test.ts
│   │   │   ├── pty-scroll.ts
│   │   │   ├── reasoning-effort.test.ts
│   │   │   ├── reasoning-effort.ts
│   │   │   ├── resolve-page-title.test.ts
│   │   │   ├── resolve-page-title.ts
│   │   │   ├── schedule.test.ts
│   │   │   ├── schedule.ts
│   │   │   ├── session-import.test.ts
│   │   │   ├── session-import.ts
│   │   │   ├── session-prune.ts
│   │   │   ├── session-refresh.test.ts
│   │   │   ├── session-refresh.ts
│   │   │   ├── shared-gateway.test.ts
│   │   │   ├── shared-gateway.ts
│   │   │   ├── terminal-font-refit.test.ts
│   │   │   ├── terminal-font-refit.ts
│   │   │   ├── utils.ts
│   │   │   ├── xterm-webgl-release.test.ts
│   │   │   └── xterm-webgl-release.ts
│   │   ├── pages/   # 22 files
│   │   │   ├── AnalyticsPage.tsx
│   │   │   ├── ChannelsPage.tsx
│   │   │   ├── ChatPage.test.tsx
│   │   │   ├── ChatPage.tsx
│   │   │   ├── ConfigPage.tsx
│   │   │   ├── CronPage.tsx
│   │   │   ├── DocsPage.tsx
│   │   │   ├── EnvPage.tsx
│   │   │   ├── FilesPage.tsx
│   │   │   ├── LogsPage.tsx
│   │   │   ├── McpPage.tsx
│   │   │   ├── ModelsPage.tsx
│   │   │   ├── PairingPage.tsx
│   │   │   ├── PluginsPage.test.ts
│   │   │   ├── PluginsPage.tsx
│   │   │   ├── ProfileBuilderPage.tsx
│   │   │   ├── ProfilesPage.tsx
│   │   │   ├── SessionsPage.test.tsx
│   │   │   ├── SessionsPage.tsx
│   │   │   ├── SkillsPage.tsx
│   │   │   ├── SystemPage.tsx
│   │   │   └── WebhooksPage.tsx
│   │   ├── plugins/   # 9 files
│   │   │   ├── PluginPage.tsx
│   │   │   ├── index.ts
│   │   │   ├── registry.test.ts
│   │   │   ├── registry.ts
│   │   │   ├── sdk.d.ts
│   │   │   ├── slots.ts
│   │   │   ├── types.ts
│   │   │   ├── usePlugins.test.ts
│   │   │   └── usePlugins.ts
│   │   ├── themes/   # 6 files
│   │   │   ├── context.tsx
│   │   │   ├── fonts.ts
│   │   │   ├── index.ts
│   │   │   ├── presets.test.ts
│   │   │   ├── presets.ts
│   │   │   └── types.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── AGENTS.md
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   └── vitest.config.ts
├── website/   # 837 files, 6 dirs
│   ├── docs/   # 458 files, 6 dirs
│   │   ├── developer-guide/   # 58 files, 1 dirs
│   │   │   ├── plugins/   # 3 files
│   │   │   │   ├── application-declarations.md
│   │   │   │   ├── catalog-submission.md
│   │   │   │   └── index.md
│   │   │   ├── _category_.json
│   │   │   ├── acp-internals.md
│   │   │   ├── adding-platform-adapters.md
│   │   │   ├── adding-providers.md
│   │   │   ├── adding-tools.md
│   │   │   ├── agent-loop.md
│   │   │   ├── architecture.md
│   │   │   ├── billing-lifecycle.md
│   │   │   ├── browser-provider-plugin.md
│   │   │   ├── browser-supervisor.md
│   │   │   ├── chronos-managed-cron-contract.md
│   │   │   ├── cli-internals.md
│   │   │   ├── codebase-ownership.md
│   │   │   ├── completion-backlog-delivery.md
│   │   │   ├── context-compression-and-caching.md
│   │   │   ├── context-engine-plugin.md
│   │   │   ├── contributing.md
│   │   │   ├── creating-skills.md
│   │   │   ├── cron-internals.md
│   │   │   ├── desktop-plugin-sdk.md
│   │   │   ├── egress-internals.md
│   │   │   ├── extending-the-cli.md
│   │   │   ├── gateway-internals.md
│   │   │   ├── gateway-monitoring.md
│   │   │   ├── gateway-session-lifecycle.md
│   │   │   ├── image-gen-provider-plugin.md
│   │   │   ├── macos-bundle-updates.md
│   │   │   ├── memory-provider-plugin.md
│   │   │   ├── micro-compaction.md
│   │   │   ├── middleware.md
│   │   │   ├── model-provider-plugin.md
│   │   │   ├── multiplexing-gateway.md
│   │   │   ├── observer-hooks.md
│   │   │   ├── onboarding-recommendations.md
│   │   │   ├── plugin-llm-access.md
│   │   │   ├── pm-audit-status.md
│   │   │   ├── programmatic-integration.md
│   │   │   ├── prompt-assembly.md
│   │   │   ├── provider-runtime.md
│   │   │   ├── relay-connector-contract.md
│   │   │   ├── relay-shared-metrics.md
│   │   │   ├── secret-source-plugin.md
│   │   │   ├── session-storage.md
│   │   │   ├── shared-bundle-builds.md
│   │   │   ├── source-update-completion.md
│   │   │   ├── stable-releases.md
│   │   │   ├── state-db-recovery.md
│   │   │   ├── streaming-tts.md
│   │   │   ├── subagent-lifecycle-api.md
│   │   │   ├── terminal-environment-plugin.md
│   │   │   ├── tools-runtime.md
│   │   │   ├── trajectory-format.md
│   │   │   ├── video-gen-provider-plugin.md
│   │   │   ├── web-search-provider-plugin.md
│   │   │   └── worktree-ui-dev.md
│   │   ├── getting-started/   # 8 files
│   │   │   ├── _category_.json
│   │   │   ├── installation.md
│   │   │   ├── learning-path.md
│   │   │   ├── nix-setup.md
│   │   │   ├── platform-support.md
│   │   │   ├── quickstart.md
│   │   │   ├── termux.md
│   │   │   └── updating.md
│   │   ├── guides/   # 36 files
│   │   │   ├── _category_.json
│   │   │   ├── agent-email-address.md
│   │   │   ├── automate-with-cron.md
│   │   │   ├── automation-blueprints.md
│   │   │   ├── aws-bedrock.md
│   │   │   ├── azure-foundry.md
│   │   │   ├── cron-script-only.md
│   │   │   ├── cron-troubleshooting.md
│   │   │   ├── daily-briefing-bot.md
│   │   │   ├── delegation-patterns.md
│   │   │   ├── desktop-native-signin.md
│   │   │   ├── github-pr-review-agent.md
│   │   │   ├── google-gemini.md
│   │   │   ├── google-vertex.md
│   │   │   ├── local-llm-on-mac.md
│   │   │   ├── local-ollama-setup.md
│   │   │   ├── manage-hermes-cloud-with-mcp.md
│   │   │   ├── microsoft-graph-app-registration.md
│   │   │   ├── migrate-from-openclaw.md
│   │   │   ├── minimax-oauth.md
│   │   │   ├── oauth-over-ssh.md
│   │   │   ├── operate-teams-meeting-pipeline.md
│   │   │   ├── pipe-script-output.md
│   │   │   ├── python-library.md
│   │   │   ├── run-hermes-with-nous-portal.md
│   │   │   ├── run-nemotron-3-ultra-free.md
│   │   │   ├── secure-hermes-on-a-work-machine.md
│   │   │   ├── team-telegram-assistant.md
│   │   │   ├── tips.md
│   │   │   ├── troubleshooting-agent-quality.md
│   │   │   ├── use-mcp-with-hermes.md
│   │   │   ├── use-soul-with-hermes.md
│   │   │   ├── use-voice-mode-with-hermes.md
│   │   │   ├── webhook-github-pr-review.md
│   │   │   ├── work-with-skills.md
│   │   │   └── xai-grok-oauth.md
│   │   ├── integrations/   # 4 files
│   │   │   ├── buzz.md
│   │   │   ├── index.md
│   │   │   ├── nous-portal.md
│   │   │   └── providers.md
│   │   ├── reference/   # 15 files
│   │   │   ├── _category_.json
│   │   │   ├── automation-blueprints-catalog.mdx
│   │   │   ├── cli-commands.md
│   │   │   ├── cli-symbols.md
│   │   │   ├── environment-variables.md
│   │   │   ├── faq.md
│   │   │   ├── mcp-config-reference.md
│   │   │   ├── model-catalog.md
│   │   │   ├── optional-skills-catalog.md
│   │   │   ├── package-management.md
│   │   │   ├── profile-commands.md
│   │   │   ├── skills-catalog.md
│   │   │   ├── slash-commands.md
│   │   │   ├── tools-reference.md
│   │   │   └── toolsets-reference.md
│   │   ├── user-guide/   # 335 files, 5 dirs
│   │   │   ├── egress/   # 3 files
│   │   │   │   ├── index.md
│   │   │   │   ├── iron-proxy.md
│   │   │   │   └── network-isolation.md
│   │   │   ├── features/   # 57 files
│   │   │   │   ├── _category_.json
│   │   │   │   ├── acp.md
│   │   │   │   ├── api-server.md
│   │   │   │   ├── batch-processing.md
│   │   │   │   ├── bot-screen.md
│   │   │   │   ├── browser.md
│   │   │   │   ├── built-in-plugins.md
│   │   │   │   ├── code-execution.md
│   │   │   │   ├── codex-app-server-runtime.md
│   │   │   │   ├── computer-use.md
│   │   │   │   ├── context-files.md
│   │   │   │   ├── context-references.md
│   │   │   │   ├── credential-pools.md
│   │   │   │   ├── credential-vault.md
│   │   │   │   ├── cron.md
│   │   │   │   ├── curator.md
│   │   │   │   ├── delegation.md
│   │   │   │   ├── deliverable-mode.md
│   │   │   │   ├── document-extraction.md
│   │   │   │   ├── extending-the-dashboard.md
│   │   │   │   ├── fallback-providers.md
│   │   │   │   ├── goals.md
│   │   │   │   ├── heartbeat.md
│   │   │   │   ├── honcho.md
│   │   │   │   ├── hooks.md
│   │   │   │   ├── image-generation.md
│   │   │   │   ├── kanban-multi-gateway.md
│   │   │   │   ├── kanban-tutorial.md
│   │   │   │   ├── kanban-worker-lanes.md
│   │   │   │   ├── kanban.md
│   │   │   │   ├── language-packs.md
│   │   │   │   ├── loops.md
│   │   │   │   ├── lsp.md
│   │   │   │   ├── mcp.md
│   │   │   │   ├── memory-providers.md
│   │   │   │   ├── memory.md
│   │   │   │   ├── mixture-of-agents.md
│   │   │   │   ├── overview.md
│   │   │   │   ├── personality.md
│   │   │   │   ├── pets.md
│   │   │   │   ├── plugin-catalog.md
│   │   │   │   ├── plugins.md
│   │   │   │   ├── provider-routing.md
│   │   │   │   ├── skills.md
│   │   │   │   ├── skins.md
│   │   │   │   ├── spotify.md
│   │   │   │   ├── subscription-proxy.md
│   │   │   │   ├── tool-gateway.md
│   │   │   │   ├── tool-search.md
│   │   │   │   ├── tools.md
│   │   │   │   ├── tts.md
│   │   │   │   ├── vision.md
│   │   │   │   ├── voice-mode.md
│   │   │   │   ├── wake-word.md
│   │   │   │   ├── web-dashboard.md
│   │   │   │   ├── web-search.md
│   │   │   │   └── x-search.md
│   │   │   ├── messaging/   # 36 files
│   │   │   │   ├── _category_.json
│   │   │   │   ├── a2a.md
│   │   │   │   ├── bluebubbles.md
│   │   │   │   ├── buzz.md
│   │   │   │   ├── dingtalk.md
│   │   │   │   ├── discord.md
│   │   │   │   ├── email.md
│   │   │   │   ├── feishu.md
│   │   │   │   ├── google_chat.md
│   │   │   │   ├── homeassistant.md
│   │   │   │   ├── index.md
│   │   │   │   ├── irc.md
│   │   │   │   ├── line.md
│   │   │   │   ├── matrix.md
│   │   │   │   ├── mattermost.md
│   │   │   │   ├── msgraph-webhook.md
│   │   │   │   ├── ntfy.md
│   │   │   │   ├── open-webui.md
│   │   │   │   ├── photon.md
│   │   │   │   ├── qqbot.md
│   │   │   │   ├── raft.md
│   │   │   │   ├── relay.md
│   │   │   │   ├── signal.md
│   │   │   │   ├── simplex.md
│   │   │   │   ├── slack.md
│   │   │   │   ├── sms.md
│   │   │   │   ├── teams-meetings.md
│   │   │   │   ├── teams.md
│   │   │   │   ├── telegram.md
│   │   │   │   ├── webhooks.md
│   │   │   │   ├── wecom-callback.md
│   │   │   │   ├── wecom.md
│   │   │   │   ├── weixin.md
│   │   │   │   ├── whatsapp-cloud.md
│   │   │   │   ├── whatsapp.md
│   │   │   │   └── yuanbao.md
│   │   │   ├── secrets/   # 4 files
│   │   │   │   ├── bitwarden.md
│   │   │   │   ├── command.md
│   │   │   │   ├── index.md
│   │   │   │   └── onepassword.md
│   │   │   ├── skills/   # 211 files, 2 dirs
│   │   │   │   ├── bundled/   # 58 files, 12 dirs
│   │   │   │   │   ├── apple/   # 4 files
│   │   │   │   │   │   ├── apple-apple-notes.md
│   │   │   │   │   │   ├── apple-apple-reminders.md
│   │   │   │   │   │   ├── apple-findmy.md
│   │   │   │   │   │   └── apple-imessage.md
│   │   │   │   │   ├── autonomous-ai-agents/   # 5 files
│   │   │   │   │   │   ├── autonomous-ai-agents-claude-code.md
│   │   │   │   │   │   ├── autonomous-ai-agents-codex.md
│   │   │   │   │   │   ├── autonomous-ai-agents-computer-use.md
│   │   │   │   │   │   ├── autonomous-ai-agents-hermes-agent.md
│   │   │   │   │   │   └── autonomous-ai-agents-opencode.md
│   │   │   │   │   ├── creative/   # 10 files
│   │   │   │   │   │   ├── creative-architecture-diagram.md
│   │   │   │   │   │   ├── creative-ascii-video.md
│   │   │   │   │   │   ├── creative-baoyu-infographic.md
│   │   │   │   │   │   ├── creative-claude-design.md
│   │   │   │   │   │   ├── creative-design-md.md
│   │   │   │   │   │   ├── creative-humanizer.md
│   │   │   │   │   │   ├── creative-manim-video.md
│   │   │   │   │   │   ├── creative-p5js.md
│   │   │   │   │   │   ├── creative-popular-web-designs.md
│   │   │   │   │   │   └── creative-songwriting-and-ai-music.md
│   │   │   │   │   ├── devops/   # 1 files
│   │   │   │   │   │   └── devops-sdlc-review.md
│   │   │   │   │   ├── email/   # 2 files
│   │   │   │   │   │   ├── email-email-inbox-triage.md
│   │   │   │   │   │   └── email-himalaya.md
│   │   │   │   │   ├── media/   # 3 files
│   │   │   │   │   │   ├── media-gif-search.md
│   │   │   │   │   │   ├── media-songsee.md
│   │   │   │   │   │   └── media-youtube-content.md
│   │   │   │   │   ├── note-taking/   # 1 files
│   │   │   │   │   │   └── note-taking-obsidian.md
│   │   │   │   │   ├── productivity/   # 14 files
│   │   │   │   │   │   ├── productivity-airtable.md
│   │   │   │   │   │   ├── productivity-box.md
│   │   │   │   │   │   ├── productivity-document-to-action-items.md
│   │   │   │   │   │   ├── productivity-docx.md
│   │   │   │   │   │   ├── productivity-google-workspace.md
│   │   │   │   │   │   ├── productivity-maps.md
│   │   │   │   │   │   ├── productivity-meeting-action-items.md
│   │   │   │   │   │   ├── productivity-notion.md
│   │   │   │   │   │   ├── productivity-pdf.md
│   │   │   │   │   │   ├── productivity-powerpoint.md
│   │   │   │   │   │   ├── productivity-product-price-monitor.md
│   │   │   │   │   │   ├── productivity-teams-meeting-pipeline.md
│   │   │   │   │   │   ├── productivity-weekly-review-planning.md
│   │   │   │   │   │   └── productivity-xlsx.md
│   │   │   │   │   ├── research/   # 4 files
│   │   │   │   │   │   ├── research-arxiv.md
│   │   │   │   │   │   ├── research-competitor-news-monitor.md
│   │   │   │   │   │   ├── research-grounded-citations.md
│   │   │   │   │   │   └── research-llm-wiki.md
│   │   │   │   │   ├── social-media/   # 1 files
│   │   │   │   │   │   └── social-media-xurl.md
│   │   │   │   │   ├── software-development/   # 12 files
│   │   │   │   │   │   ├── software-development-codebase-inspection.md
│   │   │   │   │   │   ├── software-development-dogfood.md
│   │   │   │   │   │   ├── software-development-github.md
│   │   │   │   │   │   ├── software-development-hermes-agent-skill-authoring.md
│   │   │   │   │   │   ├── software-development-inspecting-hermes-desktop-dom.md
│   │   │   │   │   │   ├── software-development-node-inspect-debugger.md
│   │   │   │   │   │   ├── software-development-python-debugpy.md
│   │   │   │   │   │   ├── software-development-requesting-code-review.md
│   │   │   │   │   │   ├── software-development-simplify-code.md
│   │   │   │   │   │   ├── software-development-spike.md
│   │   │   │   │   │   ├── software-development-systematic-debugging.md
│   │   │   │   │   │   └── software-development-test-driven-development.md
│   │   │   │   │   └── web/   # 1 files
│   │   │   │   │       └── web-blocked-page-recovery.md
│   │   │   │   ├── optional/   # 152 files, 23 dirs
│   │   │   │   │   ├── autonomous-ai-agents/   # 7 files
│   │   │   │   │   │   ├── autonomous-ai-agents-agent-merge-conflict-arbiter.md
│   │   │   │   │   │   ├── autonomous-ai-agents-antigravity-cli.md
│   │   │   │   │   │   ├── autonomous-ai-agents-blackbox.md
│   │   │   │   │   │   ├── autonomous-ai-agents-dynamic-workflow.md
│   │   │   │   │   │   ├── autonomous-ai-agents-grok.md
│   │   │   │   │   │   ├── autonomous-ai-agents-honcho.md
│   │   │   │   │   │   └── autonomous-ai-agents-openhands.md
│   │   │   │   │   ├── blockchain/   # 3 files
│   │   │   │   │   │   ├── blockchain-evm.md
│   │   │   │   │   │   ├── blockchain-hyperliquid.md
│   │   │   │   │   │   └── blockchain-solana.md
│   │   │   │   │   ├── communication/   # 1 files
│   │   │   │   │   │   └── communication-one-three-one-rule.md
│   │   │   │   │   ├── creative/   # 30 files
│   │   │   │   │   │   ├── creative-ai-presenter-video.md
│   │   │   │   │   │   ├── creative-archify.md
│   │   │   │   │   │   ├── creative-ascii-art.md
│   │   │   │   │   │   ├── creative-audiocraft-audio-generation.md
│   │   │   │   │   │   ├── creative-auteur.md
│   │   │   │   │   │   ├── creative-baoyu-article-illustrator.md
│   │   │   │   │   │   ├── creative-baoyu-comic.md
│   │   │   │   │   │   ├── creative-brag-slim.md
│   │   │   │   │   │   ├── creative-brag.md
│   │   │   │   │   │   ├── creative-comfyui.md
│   │   │   │   │   │   ├── creative-concept-diagrams.md
│   │   │   │   │   │   ├── creative-creative-ideation.md
│   │   │   │   │   │   ├── creative-draw-your-font.md
│   │   │   │   │   │   ├── creative-dream-loop.md
│   │   │   │   │   │   ├── creative-excalidraw.md
│   │   │   │   │   │   ├── creative-heartmula.md
│   │   │   │   │   │   ├── creative-hyperframes.md
│   │   │   │   │   │   ├── creative-impeccable.md
│   │   │   │   │   │   ├── creative-ip-as-logo.md
│   │   │   │   │   │   ├── creative-kanban-video-orchestrator.md
│   │   │   │   │   │   ├── creative-meme-generation.md
│   │   │   │   │   │   ├── creative-mono-color.md
│   │   │   │   │   │   ├── creative-pixel-art.md
│   │   │   │   │   │   ├── creative-pretext.md
│   │   │   │   │   │   ├── creative-simple-english.md
│   │   │   │   │   │   ├── creative-sketch.md
│   │   │   │   │   │   ├── creative-social-media-content-calendar.md
│   │   │   │   │   │   ├── creative-system-atlas.md
│   │   │   │   │   │   ├── creative-tldraw-offline.md
│   │   │   │   │   │   └── creative-unreal-mcp.md
│   │   │   │   │   ├── data-science/   # 1 files
│   │   │   │   │   │   └── data-science-jupyter-notebook.md
│   │   │   │   │   ├── devops/   # 7 files
│   │   │   │   │   │   ├── devops-actual-setup.md
│   │   │   │   │   │   ├── devops-docker-management.md
│   │   │   │   │   │   ├── devops-hermes-s6-container-supervision.md
│   │   │   │   │   │   ├── devops-inference-sh-cli.md
│   │   │   │   │   │   ├── devops-pinggy-tunnel.md
│   │   │   │   │   │   ├── devops-setup-wizard-generator.md
│   │   │   │   │   │   └── devops-watchers.md
│   │   │   │   │   ├── dogfood/   # 1 files
│   │   │   │   │   │   └── dogfood-adversarial-ux-test.md
│   │   │   │   │   ├── email/   # 1 files
│   │   │   │   │   │   └── email-agentmail.md
│   │   │   │   │   ├── finance/   # 9 files
│   │   │   │   │   │   ├── finance-3-statement-model.md
│   │   │   │   │   │   ├── finance-comps-analysis.md
│   │   │   │   │   │   ├── finance-dcf-model.md
│   │   │   │   │   │   ├── finance-excel-author.md
│   │   │   │   │   │   ├── finance-lbo-model.md
│   │   │   │   │   │   ├── finance-merger-model.md
│   │   │   │   │   │   ├── finance-polymarket.md
│   │   │   │   │   │   ├── finance-pptx-author.md
│   │   │   │   │   │   └── finance-stocks.md
│   │   │   │   │   ├── gaming/   # 2 files
│   │   │   │   │   │   ├── gaming-minecraft-modpack-server.md
│   │   │   │   │   │   └── gaming-pokemon-player.md
│   │   │   │   │   ├── health/   # 2 files
│   │   │   │   │   │   ├── health-fitness-nutrition.md
│   │   │   │   │   │   └── health-neuroskill-bci.md
│   │   │   │   │   ├── mcp/   # 3 files
│   │   │   │   │   │   ├── mcp-fastmcp.md
│   │   │   │   │   │   ├── mcp-mcp-oauth-remote-gateway.md
│   │   │   │   │   │   └── mcp-mcporter.md
│   │   │   │   │   ├── migration/   # 1 files
│   │   │   │   │   │   └── migration-openclaw-migration.md
│   │   │   │   │   ├── mlops/   # 36 files
│   │   │   │   │   │   ├── mlops-accelerate.md
│   │   │   │   │   │   ├── mlops-chroma.md
│   │   │   │   │   │   ├── mlops-clip.md
│   │   │   │   │   │   ├── mlops-evaluation-evaluating-llms-harness.md
│   │   │   │   │   │   ├── mlops-evaluation-weights-and-biases.md
│   │   │   │   │   │   ├── mlops-faiss.md
│   │   │   │   │   │   ├── mlops-flash-attention.md
│   │   │   │   │   │   ├── mlops-guidance.md
│   │   │   │   │   │   ├── mlops-huggingface-tokenizers.md
│   │   │   │   │   │   ├── mlops-inference-llama-cpp.md
│   │   │   │   │   │   ├── mlops-inference-outlines.md
│   │   │   │   │   │   ├── mlops-inference-serving-llms-vllm.md
│   │   │   │   │   │   ├── mlops-instructor.md
│   │   │   │   │   │   ├── mlops-lambda-labs.md
│   │   │   │   │   │   ├── mlops-llava.md
│   │   │   │   │   │   ├── mlops-modal.md
│   │   │   │   │   │   ├── mlops-models-huggingface-hub.md
│   │   │   │   │   │   ├── mlops-models-segment-anything-model.md
│   │   │   │   │   │   ├── mlops-nemo-curator.md
│   │   │   │   │   │   ├── mlops-obliteratus.md
│   │   │   │   │   │   ├── mlops-peft.md
│   │   │   │   │   │   ├── mlops-pinecone.md
│   │   │   │   │   │   ├── mlops-pytorch-fsdp.md
│   │   │   │   │   │   ├── mlops-pytorch-lightning.md
│   │   │   │   │   │   ├── mlops-qdrant.md
│   │   │   │   │   │   ├── mlops-research-dspy.md
│   │   │   │   │   │   ├── mlops-saelens.md
│   │   │   │   │   │   ├── mlops-simpo.md
│   │   │   │   │   │   ├── mlops-slime.md
│   │   │   │   │   │   ├── mlops-stable-diffusion.md
│   │   │   │   │   │   ├── mlops-tensorrt-llm.md
│   │   │   │   │   │   ├── mlops-torchtitan.md
│   │   │   │   │   │   ├── mlops-training-axolotl.md
│   │   │   │   │   │   ├── mlops-training-trl-fine-tuning.md
│   │   │   │   │   │   ├── mlops-training-unsloth.md
│   │   │   │   │   │   └── mlops-whisper.md
│   │   │   │   │   ├── payments/   # 3 files
│   │   │   │   │   │   ├── payments-mpp-agent.md
│   │   │   │   │   │   ├── payments-stripe-link-cli.md
│   │   │   │   │   │   └── payments-stripe-projects.md
│   │   │   │   │   ├── productivity/   # 10 files
│   │   │   │   │   │   ├── productivity-canvas.md
│   │   │   │   │   │   ├── productivity-decision-questionnaire.md
│   │   │   │   │   │   ├── productivity-here-now.md
│   │   │   │   │   │   ├── productivity-live-dashboard.md
│   │   │   │   │   │   ├── productivity-memento-flashcards.md
│   │   │   │   │   │   ├── productivity-property-listings.md
│   │   │   │   │   │   ├── productivity-shop.md
│   │   │   │   │   │   ├── productivity-shopify.md
│   │   │   │   │   │   ├── productivity-siyuan.md
│   │   │   │   │   │   └── productivity-telephony.md
│   │   │   │   │   ├── research/   # 15 files
│   │   │   │   │   │   ├── research-bioinformatics.md
│   │   │   │   │   │   ├── research-blogwatcher.md
│   │   │   │   │   │   ├── research-darwinian-evolver.md
│   │   │   │   │   │   ├── research-domain-intel.md
│   │   │   │   │   │   ├── research-drug-discovery.md
│   │   │   │   │   │   ├── research-duckduckgo-search.md
│   │   │   │   │   │   ├── research-gitnexus-explorer.md
│   │   │   │   │   │   ├── research-osint-investigation.md
│   │   │   │   │   │   ├── research-parallel-cli.md
│   │   │   │   │   │   ├── research-pinecone-research.md
│   │   │   │   │   │   ├── research-qmd.md
│   │   │   │   │   │   ├── research-research-paper-writing.md
│   │   │   │   │   │   ├── research-rss-feeds.md
│   │   │   │   │   │   ├── research-scrapling.md
│   │   │   │   │   │   └── research-searxng-search.md
│   │   │   │   │   ├── security/   # 6 files
│   │   │   │   │   │   ├── security-1password.md
│   │   │   │   │   │   ├── security-godmode.md
│   │   │   │   │   │   ├── security-oss-forensics.md
│   │   │   │   │   │   ├── security-sherlock.md
│   │   │   │   │   │   ├── security-unbroker.md
│   │   │   │   │   │   └── security-web-pentest.md
│   │   │   │   │   ├── smart-home/   # 1 files
│   │   │   │   │   │   └── smart-home-openhue.md
│   │   │   │   │   ├── social-media/   # 1 files
│   │   │   │   │   │   └── social-media-reddit-reading.md
│   │   │   │   │   ├── software-development/   # 6 files
│   │   │   │   │   │   ├── software-development-ast-grep.md
│   │   │   │   │   │   ├── software-development-code-wiki.md
│   │   │   │   │   │   ├── software-development-grill-me.md
│   │   │   │   │   │   ├── software-development-pr-lens.md
│   │   │   │   │   │   ├── software-development-rest-graphql-debug.md
│   │   │   │   │   │   └── software-development-subagent-driven-development.md
│   │   │   │   │   ├── web-development/   # 5 files
│   │   │   │   │   │   ├── web-development-cloudflare-temporary-deploy.md
│   │   │   │   │   │   ├── web-development-har-derived-api-client.md
│   │   │   │   │   │   ├── web-development-page-agent.md
│   │   │   │   │   │   ├── web-development-publish-site.md
│   │   │   │   │   │   └── web-development-scrollcraft.md
│   │   │   │   │   └── yuanbao/   # 1 files
│   │   │   │   │       └── yuanbao-yuanbao.md
│   │   │   │   └── google-workspace.md
│   │   │   ├── _category_.json
│   │   │   ├── bot-mode.md
│   │   │   ├── checkpoints-and-rollback.md
│   │   │   ├── cli.md
│   │   │   ├── configuration.md
│   │   │   ├── configuring-models.md
│   │   │   ├── desktop.md
│   │   │   ├── docker.md
│   │   │   ├── git-worktrees.md
│   │   │   ├── import-from-other-agents.md
│   │   │   ├── local-models.md
│   │   │   ├── managed-scope.md
│   │   │   ├── multi-connection-desktop.md
│   │   │   ├── multi-profile-gateways.md
│   │   │   ├── profile-distributions.md
│   │   │   ├── profiles.md
│   │   │   ├── security.md
│   │   │   ├── session-storage-recovery.md
│   │   │   ├── sessions.md
│   │   │   ├── switching-to-source.md
│   │   │   ├── tui.md
│   │   │   ├── which-file-does-what.md
│   │   │   ├── windows-native.md
│   │   │   └── windows-wsl-quickstart.md
│   │   ├── index.mdx
│   │   └── user-stories.mdx
│   ├── i18n/   # 293 files, 1 dirs
│   │   └── zh-Hans/   # 293 files, 1 dirs
│   │       └── docusaurus-plugin-content-docs/   # 293 files, 1 dirs
│   │           └── current/   # 293 files, 6 dirs
│   │               ├── developer-guide/   # 27 files, 1 dirs
│   │               │   ├── plugins/   # 1 files
│   │               │   │   └── index.md
│   │               │   ├── acp-internals.md
│   │               │   ├── adding-platform-adapters.md
│   │               │   ├── adding-providers.md
│   │               │   ├── adding-tools.md
│   │               │   ├── agent-loop.md
│   │               │   ├── architecture.md
│   │               │   ├── browser-supervisor.md
│   │               │   ├── context-compression-and-caching.md
│   │               │   ├── context-engine-plugin.md
│   │               │   ├── contributing.md
│   │               │   ├── creating-skills.md
│   │               │   ├── cron-internals.md
│   │               │   ├── extending-the-cli.md
│   │               │   ├── gateway-internals.md
│   │               │   ├── image-gen-provider-plugin.md
│   │               │   ├── memory-provider-plugin.md
│   │               │   ├── model-provider-plugin.md
│   │               │   ├── plugin-llm-access.md
│   │               │   ├── programmatic-integration.md
│   │               │   ├── prompt-assembly.md
│   │               │   ├── provider-runtime.md
│   │               │   ├── session-storage.md
│   │               │   ├── tools-runtime.md
│   │               │   ├── trajectory-format.md
│   │               │   ├── video-gen-provider-plugin.md
│   │               │   └── web-search-provider-plugin.md
│   │               ├── getting-started/   # 6 files
│   │               │   ├── installation.md
│   │               │   ├── learning-path.md
│   │               │   ├── nix-setup.md
│   │               │   ├── quickstart.md
│   │               │   ├── termux.md
│   │               │   └── updating.md
│   │               ├── guides/   # 28 files
│   │               │   ├── automate-with-cron.md
│   │               │   ├── automation-blueprints.md
│   │               │   ├── aws-bedrock.md
│   │               │   ├── azure-foundry.md
│   │               │   ├── cron-script-only.md
│   │               │   ├── cron-troubleshooting.md
│   │               │   ├── daily-briefing-bot.md
│   │               │   ├── delegation-patterns.md
│   │               │   ├── github-pr-review-agent.md
│   │               │   ├── google-gemini.md
│   │               │   ├── local-llm-on-mac.md
│   │               │   ├── local-ollama-setup.md
│   │               │   ├── microsoft-graph-app-registration.md
│   │               │   ├── migrate-from-openclaw.md
│   │               │   ├── minimax-oauth.md
│   │               │   ├── oauth-over-ssh.md
│   │               │   ├── operate-teams-meeting-pipeline.md
│   │               │   ├── pipe-script-output.md
│   │               │   ├── python-library.md
│   │               │   ├── run-hermes-with-nous-portal.md
│   │               │   ├── team-telegram-assistant.md
│   │               │   ├── tips.md
│   │               │   ├── use-mcp-with-hermes.md
│   │               │   ├── use-soul-with-hermes.md
│   │               │   ├── use-voice-mode-with-hermes.md
│   │               │   ├── webhook-github-pr-review.md
│   │               │   ├── work-with-skills.md
│   │               │   └── xai-grok-oauth.md
│   │               ├── integrations/   # 4 files
│   │               │   ├── buzz.md
│   │               │   ├── index.md
│   │               │   ├── nous-portal.md
│   │               │   └── providers.md
│   │               ├── reference/   # 11 files
│   │               │   ├── cli-commands.md
│   │               │   ├── environment-variables.md
│   │               │   ├── faq.md
│   │               │   ├── mcp-config-reference.md
│   │               │   ├── model-catalog.md
│   │               │   ├── optional-skills-catalog.md
│   │               │   ├── profile-commands.md
│   │               │   ├── skills-catalog.md
│   │               │   ├── slash-commands.md
│   │               │   ├── tools-reference.md
│   │               │   └── toolsets-reference.md
│   │               ├── user-guide/   # 215 files, 4 dirs
│   │               │   ├── features/   # 44 files
│   │               │   │   ├── acp.md
│   │               │   │   ├── api-server.md
│   │               │   │   ├── batch-processing.md
│   │               │   │   ├── browser.md
│   │               │   │   ├── built-in-plugins.md
│   │               │   │   ├── code-execution.md
│   │               │   │   ├── codex-app-server-runtime.md
│   │               │   │   ├── computer-use.md
│   │               │   │   ├── context-files.md
│   │               │   │   ├── context-references.md
│   │               │   │   ├── credential-pools.md
│   │               │   │   ├── cron.md
│   │               │   │   ├── curator.md
│   │               │   │   ├── delegation.md
│   │               │   │   ├── deliverable-mode.md
│   │               │   │   ├── extending-the-dashboard.md
│   │               │   │   ├── fallback-providers.md
│   │               │   │   ├── goals.md
│   │               │   │   ├── honcho.md
│   │               │   │   ├── hooks.md
│   │               │   │   ├── image-generation.md
│   │               │   │   ├── kanban-tutorial.md
│   │               │   │   ├── kanban-worker-lanes.md
│   │               │   │   ├── kanban.md
│   │               │   │   ├── lsp.md
│   │               │   │   ├── mcp.md
│   │               │   │   ├── memory-providers.md
│   │               │   │   ├── memory.md
│   │               │   │   ├── overview.md
│   │               │   │   ├── personality.md
│   │               │   │   ├── plugins.md
│   │               │   │   ├── provider-routing.md
│   │               │   │   ├── skills.md
│   │               │   │   ├── skins.md
│   │               │   │   ├── spotify.md
│   │               │   │   ├── subscription-proxy.md
│   │               │   │   ├── tool-gateway.md
│   │               │   │   ├── tools.md
│   │               │   │   ├── tts.md
│   │               │   │   ├── vision.md
│   │               │   │   ├── voice-mode.md
│   │               │   │   ├── web-dashboard.md
│   │               │   │   ├── web-search.md
│   │               │   │   └── x-search.md
│   │               │   ├── messaging/   # 28 files
│   │               │   │   ├── bluebubbles.md
│   │               │   │   ├── dingtalk.md
│   │               │   │   ├── discord.md
│   │               │   │   ├── email.md
│   │               │   │   ├── feishu.md
│   │               │   │   ├── google_chat.md
│   │               │   │   ├── homeassistant.md
│   │               │   │   ├── index.md
│   │               │   │   ├── line.md
│   │               │   │   ├── matrix.md
│   │               │   │   ├── mattermost.md
│   │               │   │   ├── msgraph-webhook.md
│   │               │   │   ├── ntfy.md
│   │               │   │   ├── open-webui.md
│   │               │   │   ├── qqbot.md
│   │               │   │   ├── signal.md
│   │               │   │   ├── simplex.md
│   │               │   │   ├── slack.md
│   │               │   │   ├── sms.md
│   │               │   │   ├── teams-meetings.md
│   │               │   │   ├── teams.md
│   │               │   │   ├── telegram.md
│   │               │   │   ├── webhooks.md
│   │               │   │   ├── wecom-callback.md
│   │               │   │   ├── wecom.md
│   │               │   │   ├── weixin.md
│   │               │   │   ├── whatsapp.md
│   │               │   │   └── yuanbao.md
│   │               │   ├── secrets/   # 2 files
│   │               │   │   ├── bitwarden.md
│   │               │   │   └── index.md
│   │               │   ├── skills/   # 127 files, 2 dirs
│   │               │   │   ├── bundled/   # 40 files, 10 dirs
│   │               │   │   │   ├── apple/   # 4 files
│   │               │   │   │   │   ├── apple-apple-notes.md
│   │               │   │   │   │   ├── apple-apple-reminders.md
│   │               │   │   │   │   ├── apple-findmy.md
│   │               │   │   │   │   └── apple-imessage.md
│   │               │   │   │   ├── autonomous-ai-agents/   # 4 files
│   │               │   │   │   │   ├── autonomous-ai-agents-claude-code.md
│   │               │   │   │   │   ├── autonomous-ai-agents-codex.md
│   │               │   │   │   │   ├── autonomous-ai-agents-hermes-agent.md
│   │               │   │   │   │   └── autonomous-ai-agents-opencode.md
│   │               │   │   │   ├── creative/   # 10 files
│   │               │   │   │   │   ├── creative-architecture-diagram.md
│   │               │   │   │   │   ├── creative-ascii-video.md
│   │               │   │   │   │   ├── creative-baoyu-infographic.md
│   │               │   │   │   │   ├── creative-claude-design.md
│   │               │   │   │   │   ├── creative-design-md.md
│   │               │   │   │   │   ├── creative-humanizer.md
│   │               │   │   │   │   ├── creative-manim-video.md
│   │               │   │   │   │   ├── creative-p5js.md
│   │               │   │   │   │   ├── creative-popular-web-designs.md
│   │               │   │   │   │   └── creative-songwriting-and-ai-music.md
│   │               │   │   │   ├── email/   # 1 files
│   │               │   │   │   │   └── email-himalaya.md
│   │               │   │   │   ├── media/   # 3 files
│   │               │   │   │   │   ├── media-gif-search.md
│   │               │   │   │   │   ├── media-songsee.md
│   │               │   │   │   │   └── media-youtube-content.md
│   │               │   │   │   ├── note-taking/   # 1 files
│   │               │   │   │   │   └── note-taking-obsidian.md
│   │               │   │   │   ├── productivity/   # 6 files
│   │               │   │   │   │   ├── productivity-airtable.md
│   │               │   │   │   │   ├── productivity-google-workspace.md
│   │               │   │   │   │   ├── productivity-maps.md
│   │               │   │   │   │   ├── productivity-notion.md
│   │               │   │   │   │   ├── productivity-powerpoint.md
│   │               │   │   │   │   └── productivity-teams-meeting-pipeline.md
│   │               │   │   │   ├── research/   # 2 files
│   │               │   │   │   │   ├── research-arxiv.md
│   │               │   │   │   │   └── research-llm-wiki.md
│   │               │   │   │   ├── social-media/   # 1 files
│   │               │   │   │   │   └── social-media-xurl.md
│   │               │   │   │   └── software-development/   # 8 files
│   │               │   │   │       ├── software-development-dogfood.md
│   │               │   │   │       ├── software-development-hermes-agent-skill-authoring.md
│   │               │   │   │       ├── software-development-node-inspect-debugger.md
│   │               │   │   │       ├── software-development-python-debugpy.md
│   │               │   │   │       ├── software-development-requesting-code-review.md
│   │               │   │   │       ├── software-development-spike.md
│   │               │   │   │       ├── software-development-systematic-debugging.md
│   │               │   │   │       └── software-development-test-driven-development.md
│   │               │   │   ├── optional/   # 86 files, 19 dirs
│   │               │   │   │   ├── autonomous-ai-agents/   # 2 files
│   │               │   │   │   │   ├── autonomous-ai-agents-blackbox.md
│   │               │   │   │   │   └── autonomous-ai-agents-honcho.md
│   │               │   │   │   ├── blockchain/   # 3 files
│   │               │   │   │   │   ├── blockchain-evm.md
│   │               │   │   │   │   ├── blockchain-hyperliquid.md
│   │               │   │   │   │   └── blockchain-solana.md
│   │               │   │   │   ├── communication/   # 1 files
│   │               │   │   │   │   └── communication-one-three-one-rule.md
│   │               │   │   │   ├── creative/   # 6 files
│   │               │   │   │   │   ├── creative-audiocraft-audio-generation.md
│   │               │   │   │   │   ├── creative-concept-diagrams.md
│   │               │   │   │   │   ├── creative-heartmula.md
│   │               │   │   │   │   ├── creative-hyperframes.md
│   │               │   │   │   │   ├── creative-kanban-video-orchestrator.md
│   │               │   │   │   │   └── creative-meme-generation.md
│   │               │   │   │   ├── data-science/   # 1 files
│   │               │   │   │   │   └── data-science-jupyter-notebook.md
│   │               │   │   │   ├── devops/   # 4 files
│   │               │   │   │   │   ├── devops-docker-management.md
│   │               │   │   │   │   ├── devops-inference-sh-cli.md
│   │               │   │   │   │   ├── devops-pinggy-tunnel.md
│   │               │   │   │   │   └── devops-watchers.md
│   │               │   │   │   ├── dogfood/   # 1 files
│   │               │   │   │   │   └── dogfood-adversarial-ux-test.md
│   │               │   │   │   ├── email/   # 1 files
│   │               │   │   │   │   └── email-agentmail.md
│   │               │   │   │   ├── finance/   # 9 files
│   │               │   │   │   │   ├── finance-3-statement-model.md
│   │               │   │   │   │   ├── finance-comps-analysis.md
│   │               │   │   │   │   ├── finance-dcf-model.md
│   │               │   │   │   │   ├── finance-excel-author.md
│   │               │   │   │   │   ├── finance-lbo-model.md
│   │               │   │   │   │   ├── finance-merger-model.md
│   │               │   │   │   │   ├── finance-polymarket.md
│   │               │   │   │   │   ├── finance-pptx-author.md
│   │               │   │   │   │   └── finance-stocks.md
│   │               │   │   │   ├── health/   # 2 files
│   │               │   │   │   │   ├── health-fitness-nutrition.md
│   │               │   │   │   │   └── health-neuroskill-bci.md
│   │               │   │   │   ├── mcp/   # 2 files
│   │               │   │   │   │   ├── mcp-fastmcp.md
│   │               │   │   │   │   └── mcp-mcporter.md
│   │               │   │   │   ├── migration/   # 1 files
│   │               │   │   │   │   └── migration-openclaw-migration.md
│   │               │   │   │   ├── mlops/   # 29 files
│   │               │   │   │   │   ├── mlops-accelerate.md
│   │               │   │   │   │   ├── mlops-chroma.md
│   │               │   │   │   │   ├── mlops-clip.md
│   │               │   │   │   │   ├── mlops-faiss.md
│   │               │   │   │   │   ├── mlops-flash-attention.md
│   │               │   │   │   │   ├── mlops-guidance.md
│   │               │   │   │   │   ├── mlops-huggingface-tokenizers.md
│   │               │   │   │   │   ├── mlops-inference-outlines.md
│   │               │   │   │   │   ├── mlops-instructor.md
│   │               │   │   │   │   ├── mlops-lambda-labs.md
│   │               │   │   │   │   ├── mlops-llava.md
│   │               │   │   │   │   ├── mlops-modal.md
│   │               │   │   │   │   ├── mlops-models-segment-anything-model.md
│   │               │   │   │   │   ├── mlops-nemo-curator.md
│   │               │   │   │   │   ├── mlops-peft.md
│   │               │   │   │   │   ├── mlops-pinecone.md
│   │               │   │   │   │   ├── mlops-pytorch-fsdp.md
│   │               │   │   │   │   ├── mlops-pytorch-lightning.md
│   │               │   │   │   │   ├── mlops-qdrant.md
│   │               │   │   │   │   ├── mlops-saelens.md
│   │               │   │   │   │   ├── mlops-simpo.md
│   │               │   │   │   │   ├── mlops-slime.md
│   │               │   │   │   │   ├── mlops-stable-diffusion.md
│   │               │   │   │   │   ├── mlops-tensorrt-llm.md
│   │               │   │   │   │   ├── mlops-torchtitan.md
│   │               │   │   │   │   ├── mlops-training-axolotl.md
│   │               │   │   │   │   ├── mlops-training-trl-fine-tuning.md
│   │               │   │   │   │   ├── mlops-training-unsloth.md
│   │               │   │   │   │   └── mlops-whisper.md
│   │               │   │   │   ├── productivity/   # 7 files
│   │               │   │   │   │   ├── productivity-canvas.md
│   │               │   │   │   │   ├── productivity-here-now.md
│   │               │   │   │   │   ├── productivity-memento-flashcards.md
│   │               │   │   │   │   ├── productivity-shop.md
│   │               │   │   │   │   ├── productivity-shopify.md
│   │               │   │   │   │   ├── productivity-siyuan.md
│   │               │   │   │   │   └── productivity-telephony.md
│   │               │   │   │   ├── research/   # 11 files
│   │               │   │   │   │   ├── research-bioinformatics.md
│   │               │   │   │   │   ├── research-darwinian-evolver.md
│   │               │   │   │   │   ├── research-domain-intel.md
│   │               │   │   │   │   ├── research-drug-discovery.md
│   │               │   │   │   │   ├── research-duckduckgo-search.md
│   │               │   │   │   │   ├── research-gitnexus-explorer.md
│   │               │   │   │   │   ├── research-osint-investigation.md
│   │               │   │   │   │   ├── research-parallel-cli.md
│   │               │   │   │   │   ├── research-qmd.md
│   │               │   │   │   │   ├── research-scrapling.md
│   │               │   │   │   │   └── research-searxng-search.md
│   │               │   │   │   ├── security/   # 3 files
│   │               │   │   │   │   ├── security-1password.md
│   │               │   │   │   │   ├── security-oss-forensics.md
│   │               │   │   │   │   └── security-sherlock.md
│   │               │   │   │   ├── software-development/   # 1 files
│   │               │   │   │   │   └── software-development-rest-graphql-debug.md
│   │               │   │   │   ├── web-development/   # 1 files
│   │               │   │   │   │   └── web-development-page-agent.md
│   │               │   │   │   └── yuanbao/   # 1 files
│   │               │   │   │       └── yuanbao-yuanbao.md
│   │               │   │   └── google-workspace.md
│   │               │   ├── bot-mode.md
│   │               │   ├── checkpoints-and-rollback.md
│   │               │   ├── cli.md
│   │               │   ├── configuration.md
│   │               │   ├── configuring-models.md
│   │               │   ├── docker.md
│   │               │   ├── git-worktrees.md
│   │               │   ├── profile-distributions.md
│   │               │   ├── profiles.md
│   │               │   ├── security.md
│   │               │   ├── sessions.md
│   │               │   ├── tui.md
│   │               │   ├── windows-native.md
│   │               │   └── windows-wsl-quickstart.md
│   │               ├── index.mdx
│   │               └── user-stories.mdx
│   ├── plugins/   # 2 files, 1 dirs
│   │   └── plugin-catalog-pages/   # 2 files
│   │       ├── index.js
│   │       └── readme.js
│   ├── scripts/   # 8 files
│   │   ├── check_doc_links.py
│   │   ├── extract-automation-blueprints.py
│   │   ├── extract-plugins.py
│   │   ├── extract-skills.py
│   │   ├── fetch-plugin-stars.py
│   │   ├── generate-llms-txt.py
│   │   ├── generate-skill-docs.py
│   │   └── prebuild.mjs
│   ├── src/   # 17 files, 5 dirs
│   │   ├── components/   # 10 files, 3 dirs
│   │   │   ├── AutomationBlueprintsCatalog/   # 2 files
│   │   │   │   ├── index.tsx
│   │   │   │   └── styles.module.css
│   │   │   ├── PluginCatalog/   # 6 files
│   │   │   │   ├── AuthorPage.tsx
│   │   │   │   ├── CopyButton.tsx
│   │   │   │   ├── MiniCard.tsx
│   │   │   │   ├── PluginPage.tsx
│   │   │   │   ├── catalog.ts
│   │   │   │   └── pages.module.css
│   │   │   └── UserStoriesCollage/   # 2 files
│   │   │       ├── index.tsx
│   │   │       └── styles.module.css
│   │   ├── css/   # 1 files
│   │   │   └── custom.css
│   │   ├── data/   # 1 files
│   │   │   └── userStories.json
│   │   ├── pages/   # 4 files, 2 dirs
│   │   │   ├── plugins/   # 2 files
│   │   │   │   ├── index.tsx
│   │   │   │   └── styles.module.css
│   │   │   └── skills/   # 2 files
│   │   │       ├── index.tsx
│   │   │       └── styles.module.css
│   │   └── remark/   # 1 files
│   │       └── relativeDocLinks.js
│   ├── static/   # 49 files, 3 dirs
│   │   ├── api/   # 6 files
│   │   │   ├── automation-blueprints-index.json
│   │   │   ├── model-catalog.json
│   │   │   ├── plugins-meta.json
│   │   │   ├── plugins.json
│   │   │   ├── skills-index.json
│   │   │   └── skills.json
│   │   ├── img/   # 39 files, 3 dirs
│   │   │   ├── dashboard/   # 11 files
│   │   │   │   ├── admin-channels.png
│   │   │   │   ├── admin-config.png
│   │   │   │   ├── admin-hook-create.png
│   │   │   │   ├── admin-mcp.png
│   │   │   │   ├── admin-pairing.png
│   │   │   │   ├── admin-sessions.png
│   │   │   │   ├── admin-skills-hub.png
│   │   │   │   ├── admin-system-curator.png
│   │   │   │   ├── admin-system-ops.png
│   │   │   │   ├── admin-system-top.png
│   │   │   │   └── admin-webhooks.png
│   │   │   ├── docs/   # 8 files, 2 dirs
│   │   │   │   ├── dashboard-models/   # 4 files
│   │   │   │   │   ├── auxiliary-expanded.png
│   │   │   │   │   ├── overview.png
│   │   │   │   │   ├── picker-dialog.png
│   │   │   │   │   └── use-as-dropdown.png
│   │   │   │   ├── tui-session-orchestrator/   # 2 files
│   │   │   │   │   ├── session-orchestrator-demo.mp4
│   │   │   │   │   └── session-orchestrator.png
│   │   │   │   ├── cli-layout.svg
│   │   │   │   └── session-recap.svg
│   │   │   ├── kanban-tutorial/   # 10 files
│   │   │   │   ├── 01-board-overview.png
│   │   │   │   ├── 02-board-flat.png
│   │   │   │   ├── 03-drawer-schema-task.png
│   │   │   │   ├── 04b-drawer-retry-history-scrolled.png
│   │   │   │   ├── 06-drawer-crash-recovery.png
│   │   │   │   ├── 07-fleet-transcribes.png
│   │   │   │   ├── 08-pipeline-auth.png
│   │   │   │   ├── 09-drawer-pipeline-review.png
│   │   │   │   ├── 10-drawer-in-flight.png
│   │   │   │   └── 11-drawer-gave-up.png
│   │   │   ├── apple-touch-icon.png
│   │   │   ├── favicon-16x16.png
│   │   │   ├── favicon-32x32.png
│   │   │   ├── favicon.ico
│   │   │   ├── favicon.svg
│   │   │   ├── hermes-agent-banner.png
│   │   │   ├── logo-dark.png
│   │   │   ├── logo.png
│   │   │   ├── nous-logo-dark.png
│   │   │   └── nous-logo.png
│   │   ├── oauth/   # 1 files
│   │   │   └── client-metadata.json
│   │   ├── .nojekyll
│   │   ├── llms-full.txt
│   │   └── llms.txt
│   ├── .gitignore
│   ├── .npmrc
│   ├── README.md
│   ├── docusaurus.config.ts
│   ├── package-lock.json
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── pnpm-workspace.yaml
│   ├── sidebars.ts
│   └── tsconfig.json
├── .coderabbit.yaml
├── .dockerignore
├── .env.example
├── .envrc
├── .gitattributes
├── .gitignore
├── .hadolint.yaml
├── .mailmap
├── .npmrc
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── .python-version
├── AGENTS.md
├── CONTRIBUTING.es.md
├── CONTRIBUTING.md
├── CORE_EDITS.md
├── Dockerfile
├── LICENSE
├── README.es.md
├── README.md
├── README.ur-pk.md
├── README.zh-CN.md
├── SECURITY.es.md
├── SECURITY.md
├── SOUL.md
├── SUMMARY.md
├── activate
├── activate.fish
├── activate.ps1
├── batch_runner.py
├── cli-config.yaml.example
├── cli.py
├── docker-compose.windows.yml
├── docker-compose.yml
├── eslint.config.shared.mjs
├── flake.lock
├── flake.nix
├── hermes
├── hermes_bootstrap.py
├── hermes_constants.py
├── hermes_constants_scratch.py
├── hermes_logging.py
├── hermes_startup_watchdog.py
├── hermes_state.py
├── hermes_state_common.py
├── hermes_state_compression.py
├── hermes_state_dbfile.py
├── hermes_state_errors.py
├── hermes_state_fts.py
├── hermes_state_gateway.py
├── hermes_state_guard.py
├── hermes_state_health.py
├── hermes_state_holders.py
├── hermes_state_identity.py
├── hermes_state_ids.py
├── hermes_state_lockguard.py
├── hermes_state_lockowners.py
├── hermes_state_maintenance.py
├── hermes_state_messages.py
├── hermes_state_portability.py
├── hermes_state_profile_repair.py
├── hermes_state_readpool.py
├── hermes_state_registry.py
├── hermes_state_repair.py
├── hermes_state_rewind.py
├── hermes_state_schema.py
├── hermes_state_search.py
├── hermes_state_sessions.py
├── hermes_state_telegram.py
├── hermes_state_timeline.py
├── hermes_state_titles.py
├── hermes_state_usage.py
├── hermes_state_user_copy.py
├── hermes_state_wal.py
├── hermes_time.py
├── hermes_yaml.py
├── mcp_serve.py
├── minerva
├── mini_swe_runner.py
├── model_tools.py
├── package-lock.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── pyproject.toml
├── registration_lifecycle.py
├── run_agent.py
├── setup-hermes.ps1
├── setup-hermes.sh
├── setup.py
├── toolset_distributions.py
├── toolsets.py
├── trajectory_compressor.py
├── utils.py
└── uv.lock
```
