import type { ComponentMeta } from "./schema";

import { meta as accordionMeta } from "@/components/accordion/meta";
import { meta as activityFeedMeta } from "@/components/activity-feed/meta";
import { meta as aiActionLedgerMeta } from "@/components/ai-action-ledger/meta";
import { meta as aiAgentPlanMeta } from "@/components/ai-agent-plan/meta";
import { meta as aiAgentStatusMeta } from "@/components/ai-agent-status/meta";
import { meta as aiApprovalRequestMeta } from "@/components/ai-approval-request/meta";
import { meta as aiConversationMeta } from "@/components/ai-conversation/meta";
import { meta as aiDisclosureMeta } from "@/components/ai-disclosure/meta";
import { meta as aiExtractionReviewMeta } from "@/components/ai-extraction-review/meta";
import { meta as aiInlineCompletionMeta } from "@/components/ai-inline-completion/meta";
import { meta as aiMessageMeta } from "@/components/ai-message/meta";
import { meta as aiModelSelectorMeta } from "@/components/ai-model-selector/meta";
import { meta as aiPromptInputMeta } from "@/components/ai-prompt-input/meta";
import { meta as aiReasoningMeta } from "@/components/ai-reasoning/meta";
import { meta as aiResponseMeta } from "@/components/ai-response/meta";
import { meta as aiSourcesMeta } from "@/components/ai-sources/meta";
import { meta as aiStructuredOutputMeta } from "@/components/ai-structured-output/meta";
import { meta as aiSuggestedValueMeta } from "@/components/ai-suggested-value/meta";
import { meta as aiTokenUsageMeta } from "@/components/ai-token-usage/meta";
import { meta as aiToolMeta } from "@/components/ai-tool/meta";
import { meta as alertMeta } from "@/components/alert/meta";
import { meta as avatarMeta } from "@/components/avatar/meta";
import { meta as badgeMeta } from "@/components/badge/meta";
import { meta as breadcrumbMeta } from "@/components/breadcrumb/meta";
import { meta as buttonMeta } from "@/components/button/meta";
import { meta as calendarMeta } from "@/components/calendar/meta";
import { meta as cardMeta } from "@/components/card/meta";
import { meta as checkboxMeta } from "@/components/checkbox/meta";
import { meta as codeBlockMeta } from "@/components/code-block/meta";
import { meta as collapsibleMeta } from "@/components/collapsible/meta";
import { meta as comboboxMeta } from "@/components/combobox/meta";
import { meta as commandMeta } from "@/components/command/meta";
import { meta as confirmTypedMeta } from "@/components/confirm-typed/meta";
import { meta as cronEditorMeta } from "@/components/cron-editor/meta";
import { meta as dataTableMeta } from "@/components/data-table/meta";
import { meta as datePickerMeta } from "@/components/date-picker/meta";
import { meta as directionMeta } from "@/components/direction/meta";
import { meta as dialogMeta } from "@/components/dialog/meta";
import { meta as diffViewerMeta } from "@/components/diff-viewer/meta";
import { meta as dnsRecordMeta } from "@/components/dns-record/meta";
import { meta as drawerMeta } from "@/components/drawer/meta";
import { meta as dropdownMenuMeta } from "@/components/dropdown-menu/meta";
import { meta as emptyStateMeta } from "@/components/empty-state/meta";
import { meta as fileUploadMeta } from "@/components/file-upload/meta";
import { meta as formMeta } from "@/components/form/meta";
import { meta as inputMeta } from "@/components/input/meta";
import { meta as labelMeta } from "@/components/label/meta";
import { meta as logViewerMeta } from "@/components/log-viewer/meta";
import { meta as meterMeta } from "@/components/meter/meta";
import { meta as metricDeltaMeta } from "@/components/metric-delta/meta";
import { meta as paginationMeta } from "@/components/pagination/meta";
import { meta as permissionMatrixMeta } from "@/components/permission-matrix/meta";
import { meta as popoverMeta } from "@/components/popover/meta";
import { meta as progressMeta } from "@/components/progress/meta";
import { meta as radioGroupMeta } from "@/components/radio-group/meta";
import { meta as recordDiffMeta } from "@/components/record-diff/meta";
import { meta as secretFieldMeta } from "@/components/secret-field/meta";
import { meta as selectMeta } from "@/components/select/meta";
import { meta as separatorMeta } from "@/components/separator/meta";
import { meta as sessionExpiryMeta } from "@/components/session-expiry/meta";
import { meta as sidebarMeta } from "@/components/sidebar/meta";
import { meta as sheetMeta } from "@/components/sheet/meta";
import { meta as shortcutRecorderMeta } from "@/components/shortcut-recorder/meta";
import { meta as skeletonMeta } from "@/components/skeleton/meta";
import { meta as sliderMeta } from "@/components/slider/meta";
import { meta as spinnerMeta } from "@/components/spinner/meta";
import { meta as switchMeta } from "@/components/switch/meta";
import { meta as syncStatusMeta } from "@/components/sync-status/meta";
import { meta as tableMeta } from "@/components/table/meta";
import { meta as tabsMeta } from "@/components/tabs/meta";
import { meta as tagsInputMeta } from "@/components/tags-input/meta";
import { meta as timeRangePickerMeta } from "@/components/time-range-picker/meta";
import { meta as textareaMeta } from "@/components/textarea/meta";
import { meta as toastMeta } from "@/components/toast/meta";
import { meta as tooltipMeta } from "@/components/tooltip/meta";
import { meta as dotsLoaderMeta } from "@/components/dots-loader/meta";
import { meta as ringLoaderMeta } from "@/components/ring-loader/meta";
import { meta as barLoaderMeta } from "@/components/bar-loader/meta";
import { meta as shapeLoaderMeta } from "@/components/shape-loader/meta";
import { meta as textLoaderMeta } from "@/components/text-loader/meta";
import { meta as gridLoaderMeta } from "@/components/grid-loader/meta";
import { meta as morphButtonMeta } from "@/components/morph-button/meta";
import { meta as effectButtonMeta } from "@/components/effect-button/meta";
import { meta as magneticButtonMeta } from "@/components/magnetic-button/meta";
import { meta as dotMorphButtonMeta } from "@/components/dot-morph-button/meta";
import { meta as focusBlurLinksMeta } from "@/components/focus-blur-links/meta";
import { meta as copyButtonMeta } from "@/components/copy-button/meta";
import { meta as textEffectMeta } from "@/components/text-effect/meta";
import { meta as textSwapMeta } from "@/components/text-swap/meta";
import { meta as shimmerTextMeta } from "@/components/shimmer-text/meta";
import { meta as scrambleTextMeta } from "@/components/scramble-text/meta";
import { meta as typewriterTextMeta } from "@/components/typewriter-text/meta";
import { meta as scrollRevealTextMeta } from "@/components/scroll-reveal-text/meta";
import { meta as numberFlowMeta } from "@/components/number-flow/meta";
import { meta as cardSpreadMeta } from "@/components/card-spread/meta";
import { meta as carousel3dMeta } from "@/components/carousel-3d/meta";
import { meta as timeStackMeta } from "@/components/time-stack/meta";
import { meta as expandableCardsMeta } from "@/components/expandable-cards/meta";
import { meta as glowCardMeta } from "@/components/glow-card/meta";
import { meta as photoStackMeta } from "@/components/photo-stack/meta";
import { meta as cardStackMeta } from "@/components/card-stack/meta";
import { meta as bookMeta } from "@/components/book/meta";
import { meta as productCardMeta } from "@/components/product-card/meta";
import { meta as marqueeMeta } from "@/components/marquee/meta";
import { meta as reviewsCarouselMeta } from "@/components/reviews-carousel/meta";
import { meta as inviteCarouselMeta } from "@/components/invite-carousel/meta";
import { meta as swipeCarouselMeta } from "@/components/swipe-carousel/meta";
import { meta as imageAccordionMeta } from "@/components/image-accordion/meta";
import { meta as tiltCardMeta } from "@/components/tilt-card/meta";
import { meta as ditherCanvasMeta } from "@/components/dither-canvas/meta";
import { meta as ditherDonutMeta } from "@/components/dither-donut/meta";
import { meta as ditherBarMeta } from "@/components/dither-bar/meta";
import { meta as ditherAreaMeta } from "@/components/dither-area/meta";
import { meta as ditherLineMeta } from "@/components/dither-line/meta";
import { meta as ditherHeatmapMeta } from "@/components/dither-heatmap/meta";
import { meta as ditherGaugeMeta } from "@/components/dither-gauge/meta";
import { meta as ditherScatterMeta } from "@/components/dither-scatter/meta";
import { meta as ditherFunnelMeta } from "@/components/dither-funnel/meta";
import { meta as ditherMeterMeta } from "@/components/dither-meter/meta";
import { meta as uptimeMatrixMeta } from "@/components/uptime-matrix/meta";
import { meta as avatarGroupMeta } from "@/components/avatar-group/meta";
import { meta as appStackMeta } from "@/components/app-stack/meta";
import { meta as contributionGraphMeta } from "@/components/contribution-graph/meta";
import { meta as starCountMeta } from "@/components/star-count/meta";
import { meta as notificationBadgeMeta } from "@/components/notification-badge/meta";
import { meta as switchboardCardMeta } from "@/components/switchboard-card/meta";
import { meta as islandMeta } from "@/components/island/meta";
import { meta as morphSurfaceMeta } from "@/components/morph-surface/meta";
import { meta as gooeyPopoverMeta } from "@/components/gooey-popover/meta";
import { meta as richPopoverMeta } from "@/components/rich-popover/meta";
import { meta as commentBubbleMeta } from "@/components/comment-bubble/meta";
import { meta as accountMenuMeta } from "@/components/account-menu/meta";
import { meta as exposureSliderMeta } from "@/components/exposure-slider/meta";
import { meta as scrubberMeta } from "@/components/scrubber/meta";
import { meta as imageSelectorMeta } from "@/components/image-selector/meta";
import { meta as imageMetadataMeta } from "@/components/image-metadata/meta";
import { meta as photoTabsMeta } from "@/components/photo-tabs/meta";
import { meta as socialSelectorMeta } from "@/components/social-selector/meta";
import { meta as expandableListMeta } from "@/components/expandable-list/meta";
import { meta as otpInputMeta } from "@/components/otp-input/meta";
import { meta as stepperMeta } from "@/components/stepper/meta";
import { meta as contextMenuMeta } from "@/components/context-menu/meta";
import { meta as tweetCardMeta } from "@/components/tweet-card/meta";
import { meta as cursorFollowMeta } from "@/components/cursor-follow/meta";
import { meta as gradientOrbMeta } from "@/components/gradient-orb/meta";
import { meta as orbFaceMeta } from "@/components/orb-face/meta";
import { meta as pixelAvatarMeta } from "@/components/pixel-avatar/meta";
import { meta as aiLoaderMeta } from "@/components/ai-loader/meta";
import { meta as aiSuggestionsMeta } from "@/components/ai-suggestions/meta";
import { meta as aiBranchMeta } from "@/components/ai-branch/meta";
import { meta as aiArtifactMeta } from "@/components/ai-artifact/meta";
import { meta as shaderTransitionMeta } from "@/components/shader-transition/meta";
import { meta as magneticSelectMeta } from "@/components/magnetic-select/meta";
import { meta as aspectMorphMeta } from "@/components/aspect-morph/meta";
import { meta as createMenuMeta } from "@/components/create-menu/meta";
import { meta as radialMenuMeta } from "@/components/radial-menu/meta";
import { meta as canvasToolbarMeta } from "@/components/canvas-toolbar/meta";
import { meta as gooTabsMeta } from "@/components/goo-tabs/meta";
import { meta as assigneePickerMeta } from "@/components/assignee-picker/meta";
import { meta as selectionListMeta } from "@/components/selection-list/meta";
import { meta as browserTabsMeta } from "@/components/browser-tabs/meta";
import { meta as actionNodeMeta } from "@/components/action-node/meta";
import { meta as gooBallMeta } from "@/components/goo-ball/meta";
import { meta as glassBubbleMeta } from "@/components/glass-bubble/meta";
import { meta as dragStepperMeta } from "@/components/drag-stepper/meta";
import { meta as sloshSliderMeta } from "@/components/slosh-slider/meta";
import { meta as reorderListMeta } from "@/components/reorder-list/meta";
import { meta as magnifyDockMeta } from "@/components/magnify-dock/meta";
import { meta as rangeDialMeta } from "@/components/range-dial/meta";
import { meta as foldingFrameMeta } from "@/components/folding-frame/meta";
import { meta as slideToConfirmMeta } from "@/components/slide-to-confirm/meta";
import { meta as pullToRefreshMeta } from "@/components/pull-to-refresh/meta";
import { meta as todoTowerMeta } from "@/components/todo-tower/meta";
import { meta as paletteGeneratorMeta } from "@/components/palette-generator/meta";
import { meta as inlineConfirmMeta } from "@/components/inline-confirm/meta";
import { meta as liquidToggleMeta } from "@/components/liquid-toggle/meta";
import { meta as animatedChecklistMeta } from "@/components/animated-checklist/meta";
import { meta as nowPlayingMeta } from "@/components/now-playing/meta";
import { meta as notifyButtonMeta } from "@/components/notify-button/meta";
import { meta as tickProgressMeta } from "@/components/tick-progress/meta";
import { meta as escapeButtonMeta } from "@/components/escape-button/meta";
import { meta as expandingSearchMeta } from "@/components/expanding-search/meta";
import { meta as dialMeta } from "@/components/dial/meta";
import { meta as commandBarMeta } from "@/components/command-bar/meta";
import { meta as durationPickerMeta } from "@/components/duration-picker/meta";
import { meta as ratingMeta } from "@/components/rating/meta";
import { meta as holdButtonMeta } from "@/components/hold-button/meta";
import { meta as themeToggleMeta } from "@/components/theme-toggle/meta";
import { meta as emojiReactionMeta } from "@/components/emoji-reaction/meta";
import { meta as notificationBellMeta } from "@/components/notification-bell/meta";
import { meta as likeButtonMeta } from "@/components/like-button/meta";
import { meta as countdownMeta } from "@/components/countdown/meta";
import { meta as folderMeta } from "@/components/folder/meta";
import { meta as gravityFieldMeta } from "@/components/gravity-field/meta";
import { meta as stepPlayerMeta } from "@/components/step-player/meta";
import { meta as matrixOrbMeta } from "@/components/matrix-orb/meta";
import { meta as fluidOrbMeta } from "@/components/fluid-orb/meta";
import { meta as gridRevealMeta } from "@/components/grid-reveal/meta";
import { meta as railNavMeta } from "@/components/rail-nav/meta";
import { meta as minimapNavMeta } from "@/components/minimap-nav/meta";
import { meta as scrollProgressMeta } from "@/components/scroll-progress/meta";
import { meta as gooeyNavMeta } from "@/components/gooey-nav/meta";
import { meta as agentSurfaceMeta } from "@/components/agent-surface/meta";
import { meta as controlBatonMeta } from "@/components/control-baton/meta";
import { meta as streamAnnouncerMeta } from "@/components/stream-announcer/meta";
import { meta as agentApprovalsMeta } from "@/components/agent-approvals/meta";
import { meta as agentLedgerMeta } from "@/components/agent-ledger/meta";
import { meta as agentFormMeta } from "@/components/agent-form/meta";
import { meta as agentDataTableMeta } from "@/components/agent-data-table/meta";
import { meta as blastRadiusMeta } from "@/components/blast-radius/meta";
import { meta as agentReplayMeta } from "@/components/agent-replay/meta";
import { meta as aiSuggestModeMeta } from "@/components/ai-suggest-mode/meta";
import { meta as promptRedactorMeta } from "@/components/prompt-redactor/meta";
import { meta as provenanceTextMeta } from "@/components/provenance-text/meta";
import { meta as nlFilterMeta } from "@/components/nl-filter/meta";
import { meta as memoryInspectorMeta } from "@/components/memory-inspector/meta";
import { meta as quantityInputMeta } from "@/components/quantity-input/meta";
import { meta as permissionPromptMeta } from "@/components/permission-prompt/meta";
import { meta as chartSonifierMeta } from "@/components/chart-sonifier/meta";
import { meta as expressionEditorMeta } from "@/components/expression-editor/meta";
import { meta as alertDialogMeta } from "@/components/alert-dialog/meta";
import { meta as hoverCardMeta } from "@/components/hover-card/meta";
import { meta as previewLinkCardMeta } from "@/components/preview-link-card/meta";
import { meta as toggleMeta } from "@/components/toggle/meta";
import { meta as toggleGroupMeta } from "@/components/toggle-group/meta";
import { meta as fileTreeMeta } from "@/components/file-tree/meta";
import { meta as codeTabsMeta } from "@/components/code-tabs/meta";
import { meta as pinListMeta } from "@/components/pin-list/meta";
import { meta as notificationListMeta } from "@/components/notification-list/meta";
import { meta as flipButtonMeta } from "@/components/flip-button/meta";
import { meta as rippleButtonMeta } from "@/components/ripple-button/meta";
import { meta as liquidButtonMeta } from "@/components/liquid-button/meta";
import { meta as shareButtonMeta } from "@/components/share-button/meta";
import { meta as flipCardMeta } from "@/components/flip-card/meta";
import { meta as managementBarMeta } from "@/components/management-bar/meta";
import { meta as radialNavMeta } from "@/components/radial-nav/meta";
import { meta as radialIntroMeta } from "@/components/radial-intro/meta";
import { meta as starsBackgroundMeta } from "@/components/stars-background/meta";
import { meta as gravityStarsBackgroundMeta } from "@/components/gravity-stars-background/meta";
import { meta as fireworksBackgroundMeta } from "@/components/fireworks-background/meta";
import { meta as holeBackgroundMeta } from "@/components/hole-background/meta";
import { meta as bubbleBackgroundMeta } from "@/components/bubble-background/meta";
import { meta as gradientBackgroundMeta } from "@/components/gradient-background/meta";
import { meta as hexagonBackgroundMeta } from "@/components/hexagon-background/meta";
import { meta as cosmicBackgroundMeta } from "@/components/cosmic-background/meta";
import { meta as borderBeamMeta } from "@/components/border-beam/meta";
import { meta as auroraBackgroundMeta } from "@/components/aurora-background/meta";
import { meta as shaderBackgroundMeta } from "@/components/shader-background/meta";
import { meta as carouselMeta } from "@/components/carousel/meta";
import { meta as comparisonSliderMeta } from "@/components/comparison-slider/meta";
import { meta as colorPickerMeta } from "@/components/color-picker/meta";
import { meta as resizableMeta } from "@/components/resizable/meta";
import { meta as passwordStrengthMeta } from "@/components/password-strength/meta";
import { meta as patternBackgroundMeta } from "@/components/pattern-background/meta";
import { meta as interactiveGridMeta } from "@/components/interactive-grid/meta";
import { meta as lightBeamsMeta } from "@/components/light-beams/meta";
import { meta as flowFieldMeta } from "@/components/flow-field/meta";
import { meta as scrollRevealMeta } from "@/components/scroll-reveal/meta";
import { meta as parallaxMeta } from "@/components/parallax/meta";
import { meta as stackingCardsMeta } from "@/components/stacking-cards/meta";
import { meta as horizontalScrollMeta } from "@/components/horizontal-scroll/meta";
import { meta as imageTrailMeta } from "@/components/image-trail/meta";
import { meta as cursorSpotlightMeta } from "@/components/cursor-spotlight/meta";
import { meta as gradientTextMeta } from "@/components/gradient-text/meta";
import { meta as highlightTextMeta } from "@/components/highlight-text/meta";
import { meta as letterSwapMeta } from "@/components/letter-swap/meta";
import { meta as proximityTextMeta } from "@/components/proximity-text/meta";
import { meta as confettiButtonMeta } from "@/components/confetti-button/meta";
import { meta as bentoGridMeta } from "@/components/bento-grid/meta";
import { meta as navigationMenuMeta } from "@/components/navigation-menu/meta";
import { meta as navbarMeta } from "@/components/navbar/meta";
import { meta as bottomNavMeta } from "@/components/bottom-nav/meta";
import { meta as audioVisualizerMeta } from "@/components/audio-visualizer/meta";
import { meta as voiceInputMeta } from "@/components/voice-input/meta";
import { meta as workflowGraphMeta } from "@/components/workflow-graph/meta";
import { meta as modelComparisonMeta } from "@/components/model-comparison/meta";
import { meta as cubeMeta } from "@/components/cube/meta";
import { meta as imageRingMeta } from "@/components/image-ring/meta";
import { meta as deviceMockupMeta } from "@/components/device-mockup/meta";
import { meta as globeMeta } from "@/components/globe/meta";
import { meta as modelViewerMeta } from "@/components/model-viewer/meta";
import { meta as boulderRunSwitchMeta } from "@/components/boulder-run-switch/meta";
import { meta as reactorSwitchMeta } from "@/components/reactor-switch/meta";
import { meta as symbioteSwitchMeta } from "@/components/symbiote-switch/meta";
import { meta as snowGlobeSwitchMeta } from "@/components/snow-globe-switch/meta";
import { meta as mercurySwitchMeta } from "@/components/mercury-switch/meta";
import { meta as dotMatrixSwitchMeta } from "@/components/dot-matrix-switch/meta";
import { meta as tideSwitchMeta } from "@/components/tide-switch/meta";
import { meta as neonSignSwitchMeta } from "@/components/neon-sign-switch/meta";
import { meta as origamiSwitchMeta } from "@/components/origami-switch/meta";
import { meta as eclipseSwitchMeta } from "@/components/eclipse-switch/meta";
import { meta as sleepyBlobSwitchMeta } from "@/components/sleepy-blob-switch/meta";
import { meta as dotMatrixLoaderMeta } from "@/components/dot-matrix-loader/meta";
import { meta as breathRingsMeta } from "@/components/breath-rings/meta";
import { meta as likeCounterMeta } from "@/components/like-counter/meta";
import { meta as segmentedPillMeta } from "@/components/segmented-pill/meta";
import { meta as dayNightSwitchMeta } from "@/components/day-night-switch/meta";
import { meta as tabBarMeta } from "@/components/tab-bar/meta";
import { meta as arcBreathMeta } from "@/components/arc-breath/meta";
import { meta as uploadButtonMeta } from "@/components/upload-button/meta";
import { meta as starRatingMeta } from "@/components/star-rating/meta";
import { meta as radarMeta } from "@/components/radar/meta";
import { meta as miniPlayerMeta } from "@/components/mini-player/meta";
import { meta as coverFlowMeta } from "@/components/cover-flow/meta";
import { meta as glassTiltCardMeta } from "@/components/glass-tilt-card/meta";
import { meta as faceIdMeta } from "@/components/face-id/meta";
import { meta as storyViewerMeta } from "@/components/story-viewer/meta";
import { meta as pillToastMeta } from "@/components/pill-toast/meta";
import { meta as waveBarsMeta } from "@/components/wave-bars/meta";
import { meta as messageThreadMeta } from "@/components/message-thread/meta";
import { meta as magneticOrbMeta } from "@/components/magnetic-orb/meta";
import { meta as shimmerSkeletonMeta } from "@/components/shimmer-skeleton/meta";
import { meta as textRevealMeta } from "@/components/text-reveal/meta";
import { meta as orbitDotsMeta } from "@/components/orbit-dots/meta";
import { meta as cartBadgeMeta } from "@/components/cart-badge/meta";
import { meta as heartbeatMeta } from "@/components/heartbeat/meta";
import { meta as swipeActionsMeta } from "@/components/swipe-actions/meta";
import { meta as bulgeVolumeMeta } from "@/components/bulge-volume/meta";
import { meta as ringDotsMeta } from "@/components/ring-dots/meta";
import { meta as stepTrackMeta } from "@/components/step-track/meta";
import { meta as breathOrbMeta } from "@/components/breath-orb/meta";
import { meta as notchSliderMeta } from "@/components/notch-slider/meta";
import { meta as quantityStepperMeta } from "@/components/quantity-stepper/meta";
import { meta as pulseDotsMeta } from "@/components/pulse-dots/meta";
import { meta as planPickerMeta } from "@/components/plan-picker/meta";
import { meta as pullCordMeta } from "@/components/pull-cord/meta";
import { meta as elasticSliderMeta } from "@/components/elastic-slider/meta";
import { meta as alignToggleMeta } from "@/components/align-toggle/meta";
import { meta as morphBlobMeta } from "@/components/morph-blob/meta";
import { meta as signaturePadMeta } from "@/components/signature-pad/meta";
import { meta as wheelPickerMeta } from "@/components/wheel-picker/meta";
import { meta as flapBoardMeta } from "@/components/flap-board/meta";
import { meta as fallingTextMeta } from "@/components/falling-text/meta";
import { meta as magneticLettersMeta } from "@/components/magnetic-letters/meta";
import { meta as dustDeleteMeta } from "@/components/dust-delete/meta";
import { meta as pagePeelMeta } from "@/components/page-peel/meta";
import { meta as heartRateMeta } from "@/components/heart-rate/meta";
import { meta as bubbleSliderMeta } from "@/components/bubble-slider/meta";
import { meta as voiceStateMeta } from "@/components/voice-state/meta";

/**
 * Every component in the registry.
 *
 * An explicit list rather than a glob: the registry build runs in plain Node,
 * where bundler-only globbing is unavailable, and a static list is also what
 * lets the bundle tree-shake. `meta.test.ts` fails if a component directory
 * exists that is missing from here, so it cannot silently fall out of date.
 *
 * Identifiers carry a `Meta` suffix because component names include reserved
 * words — `switch` cannot be a binding name.
 */
export const componentMetas: ComponentMeta[] = [
  accordionMeta,
  activityFeedMeta,
  aiActionLedgerMeta,
  aiAgentPlanMeta,
  aiAgentStatusMeta,
  aiApprovalRequestMeta,
  aiConversationMeta,
  aiDisclosureMeta,
  aiExtractionReviewMeta,
  aiInlineCompletionMeta,
  aiMessageMeta,
  aiModelSelectorMeta,
  aiPromptInputMeta,
  aiReasoningMeta,
  aiResponseMeta,
  aiSourcesMeta,
  aiStructuredOutputMeta,
  aiSuggestedValueMeta,
  aiTokenUsageMeta,
  aiToolMeta,
  alertMeta,
  avatarMeta,
  badgeMeta,
  breadcrumbMeta,
  buttonMeta,
  calendarMeta,
  cardMeta,
  checkboxMeta,
  codeBlockMeta,
  collapsibleMeta,
  comboboxMeta,
  commandMeta,
  confirmTypedMeta,
  cronEditorMeta,
  dataTableMeta,
  datePickerMeta,
  dialogMeta,
  directionMeta,
  diffViewerMeta,
  dnsRecordMeta,
  drawerMeta,
  dropdownMenuMeta,
  emptyStateMeta,
  fileUploadMeta,
  formMeta,
  inputMeta,
  labelMeta,
  logViewerMeta,
  meterMeta,
  metricDeltaMeta,
  paginationMeta,
  permissionMatrixMeta,
  popoverMeta,
  progressMeta,
  radioGroupMeta,
  recordDiffMeta,
  secretFieldMeta,
  selectMeta,
  separatorMeta,
  sessionExpiryMeta,
  sheetMeta,
  sidebarMeta,
  shortcutRecorderMeta,
  skeletonMeta,
  sliderMeta,
  spinnerMeta,
  switchMeta,
  syncStatusMeta,
  tableMeta,
  tabsMeta,
  tagsInputMeta,
  timeRangePickerMeta,
  textareaMeta,
  toastMeta,
  tooltipMeta,
  dotsLoaderMeta,
  ringLoaderMeta,
  barLoaderMeta,
  shapeLoaderMeta,
  textLoaderMeta,
  gridLoaderMeta,
  morphButtonMeta,
  effectButtonMeta,
  magneticButtonMeta,
  dotMorphButtonMeta,
  focusBlurLinksMeta,
  copyButtonMeta,
  textEffectMeta,
  textSwapMeta,
  shimmerTextMeta,
  scrambleTextMeta,
  typewriterTextMeta,
  scrollRevealTextMeta,
  numberFlowMeta,
  cardSpreadMeta,
  carousel3dMeta,
  timeStackMeta,
  expandableCardsMeta,
  glowCardMeta,
  photoStackMeta,
  cardStackMeta,
  bookMeta,
  productCardMeta,
  marqueeMeta,
  reviewsCarouselMeta,
  inviteCarouselMeta,
  swipeCarouselMeta,
  imageAccordionMeta,
  tiltCardMeta,
  ditherCanvasMeta,
  ditherDonutMeta,
  ditherBarMeta,
  ditherAreaMeta,
  ditherLineMeta,
  ditherHeatmapMeta,
  ditherGaugeMeta,
  ditherScatterMeta,
  ditherFunnelMeta,
  ditherMeterMeta,
  uptimeMatrixMeta,
  avatarGroupMeta,
  appStackMeta,
  contributionGraphMeta,
  starCountMeta,
  notificationBadgeMeta,
  switchboardCardMeta,
  islandMeta,
  morphSurfaceMeta,
  gooeyPopoverMeta,
  richPopoverMeta,
  commentBubbleMeta,
  accountMenuMeta,
  exposureSliderMeta,
  scrubberMeta,
  imageSelectorMeta,
  imageMetadataMeta,
  photoTabsMeta,
  socialSelectorMeta,
  expandableListMeta,
  otpInputMeta,
  stepperMeta,
  contextMenuMeta,
  tweetCardMeta,
  cursorFollowMeta,
  gradientOrbMeta,
  orbFaceMeta,
  pixelAvatarMeta,
  aiLoaderMeta,
  aiSuggestionsMeta,
  aiBranchMeta,
  aiArtifactMeta,
  shaderTransitionMeta,
  magneticSelectMeta,
  aspectMorphMeta,
  createMenuMeta,
  radialMenuMeta,
  canvasToolbarMeta,
  gooTabsMeta,
  assigneePickerMeta,
  selectionListMeta,
  browserTabsMeta,
  actionNodeMeta,
  gooBallMeta,
  glassBubbleMeta,
  dragStepperMeta,
  sloshSliderMeta,
  reorderListMeta,
  magnifyDockMeta,
  rangeDialMeta,
  foldingFrameMeta,
  slideToConfirmMeta,
  pullToRefreshMeta,
  todoTowerMeta,
  paletteGeneratorMeta,
  inlineConfirmMeta,
  liquidToggleMeta,
  animatedChecklistMeta,
  nowPlayingMeta,
  notifyButtonMeta,
  tickProgressMeta,
  escapeButtonMeta,
  expandingSearchMeta,
  dialMeta,
  commandBarMeta,
  durationPickerMeta,
  ratingMeta,
  holdButtonMeta,
  themeToggleMeta,
  emojiReactionMeta,
  notificationBellMeta,
  likeButtonMeta,
  countdownMeta,
  folderMeta,
  gravityFieldMeta,
  stepPlayerMeta,
  matrixOrbMeta,
  fluidOrbMeta,
  gridRevealMeta,
  railNavMeta,
  minimapNavMeta,
  scrollProgressMeta,
  gooeyNavMeta,
  agentSurfaceMeta,
  controlBatonMeta,
  streamAnnouncerMeta,
  agentApprovalsMeta,
  agentLedgerMeta,
  agentFormMeta,
  agentDataTableMeta,
  blastRadiusMeta,
  agentReplayMeta,
  aiSuggestModeMeta,
  promptRedactorMeta,
  provenanceTextMeta,
  nlFilterMeta,
  memoryInspectorMeta,
  quantityInputMeta,
  permissionPromptMeta,
  chartSonifierMeta,
  expressionEditorMeta,
  alertDialogMeta,
  hoverCardMeta,
  previewLinkCardMeta,
  toggleMeta,
  toggleGroupMeta,
  fileTreeMeta,
  codeTabsMeta,
  pinListMeta,
  notificationListMeta,
  flipButtonMeta,
  rippleButtonMeta,
  liquidButtonMeta,
  shareButtonMeta,
  flipCardMeta,
  managementBarMeta,
  radialNavMeta,
  radialIntroMeta,
  starsBackgroundMeta,
  gravityStarsBackgroundMeta,
  fireworksBackgroundMeta,
  holeBackgroundMeta,
  bubbleBackgroundMeta,
  gradientBackgroundMeta,
  hexagonBackgroundMeta,
  cosmicBackgroundMeta,
  borderBeamMeta,
  auroraBackgroundMeta,
  shaderBackgroundMeta,
  carouselMeta,
  comparisonSliderMeta,
  colorPickerMeta,
  resizableMeta,
  passwordStrengthMeta,
  patternBackgroundMeta,
  interactiveGridMeta,
  lightBeamsMeta,
  flowFieldMeta,
  scrollRevealMeta,
  parallaxMeta,
  stackingCardsMeta,
  horizontalScrollMeta,
  imageTrailMeta,
  cursorSpotlightMeta,
  gradientTextMeta,
  highlightTextMeta,
  letterSwapMeta,
  proximityTextMeta,
  confettiButtonMeta,
  bentoGridMeta,
  navigationMenuMeta,
  navbarMeta,
  bottomNavMeta,
  audioVisualizerMeta,
  voiceInputMeta,
  workflowGraphMeta,
  modelComparisonMeta,
  cubeMeta,
  imageRingMeta,
  deviceMockupMeta,
  globeMeta,
  modelViewerMeta,
  boulderRunSwitchMeta,
  reactorSwitchMeta,
  symbioteSwitchMeta,
  snowGlobeSwitchMeta,
  mercurySwitchMeta,
  dotMatrixSwitchMeta,
  tideSwitchMeta,
  neonSignSwitchMeta,
  origamiSwitchMeta,
  eclipseSwitchMeta,
  sleepyBlobSwitchMeta,
  dotMatrixLoaderMeta,
  breathRingsMeta,
  likeCounterMeta,
  segmentedPillMeta,
  dayNightSwitchMeta,
  tabBarMeta,
  arcBreathMeta,
  uploadButtonMeta,
  starRatingMeta,
  radarMeta,
  miniPlayerMeta,
  coverFlowMeta,
  glassTiltCardMeta,
  faceIdMeta,
  storyViewerMeta,
  pillToastMeta,
  waveBarsMeta,
  messageThreadMeta,
  magneticOrbMeta,
  shimmerSkeletonMeta,
  textRevealMeta,
  orbitDotsMeta,
  cartBadgeMeta,
  heartbeatMeta,
  swipeActionsMeta,
  bulgeVolumeMeta,
  ringDotsMeta,
  stepTrackMeta,
  breathOrbMeta,
  notchSliderMeta,
  quantityStepperMeta,
  pulseDotsMeta,
  planPickerMeta,
  pullCordMeta,
  elasticSliderMeta,
  alignToggleMeta,
  morphBlobMeta,
  signaturePadMeta,
  wheelPickerMeta,
  flapBoardMeta,
  fallingTextMeta,
  magneticLettersMeta,
  dustDeleteMeta,
  pagePeelMeta,
  heartRateMeta,
  bubbleSliderMeta,
  voiceStateMeta,
];

// This file is the `@dowel-ui/react/registry` entry point, so the block and hook
// barrels are re-exported here — the registry build reads all three through one
// import.
export { blockMetas } from "./blocks";
export { hookMetas } from "./hooks";
export { COMPONENT_CATEGORIES, COMPONENT_STATUSES } from "./schema";
export type { ComponentCategory, ComponentMeta, ComponentStatus, ControlHint } from "./schema";
