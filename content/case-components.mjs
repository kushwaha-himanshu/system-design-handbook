export const componentDetails={
'url-shortener': [
 'Redirect service: resolve code, validate expiry, and return a controlled redirect. It owns the hot read path.',
 'Link creator: validate destinations, allocate a random code, and commit uniqueness in the durable store.',
 'Cache: TTL must not exceed the expiry policy; deletion must invalidate entries. Analytics: accept deduplicated events outside the redirect path.'
],
'messaging-application':[
 'Connection gateway: tracks authenticated session and device connections; does not store authoritative conversation history.',
 'Message service: verifies membership and assigns a per-conversation sequence. A unique sender/client identifier protects retries.',
 'Delivery workers: consume outbox events, route to device gateways, issue offline notifications, and tolerate repeated delivery.'
],
'video-streaming-platform':[
 'Upload API: starts resumable multipart sessions and issues short-lived scoped URLs. Storage receives bytes directly.',
 'Transcode scheduler: tracks source checksum and rendition configuration; workers generate segments and publish manifests only after verifying outputs.',
 'Playback API: checks rights and returns a manifest. Edge CDN caches segments and player chooses quality based on buffer and bandwidth.'
],
'social-media-feed':[
 'Post service: owns posts and privacy metadata; commits post and outbox event together.',
 'Fan-out workers: page through followers and materialize post IDs for ordinary authors, with unique inbox entries.',
 'Feed service: merges pull-only author posts with inbox candidates; hydrates post details and rechecks privacy before returning cursor.'
],
'ride-booking-platform':[
 'Location gateway: validates driver identity and discards older location versions; hot geospatial index uses last-seen expiration.',
 'Matcher: searches nearby cells, ranks candidate drivers by estimated travel time and requests a short-lived reservation.',
 'Trip service: owns state and assignment uniqueness; only confirmed versions permit accept, cancel or complete transitions.'
],
'e-commerce-system':[
 'Catalog and search: publish product change events to a search projection. Browse is independent of checkout.',
 'Inventory: atomically holds available quantity with expiration and a unique reservation reference, preventing oversell.',
 'Order coordinator: manages pending, confirmed and failed states, tracks payment provider references, and triggers fulfillment after confirmation.'
],
'notification-service':[
 'Intake API: validates preferences, message template version and stable event ID before accepting durable work.',
 'Channel workers: isolate quotas and retry budgets for email, SMS and push. Render only authorized template variables.',
 'Receipt handler: authenticates provider callbacks, deduplicates them and updates delivery state according to valid transitions.'
],
'payment-system':[
 'Intent service: validates currency and amount in integer minor units, and persists stable client idempotency key before initiating provider effects.',
 'Provider adapter: tokenized API and stable merchant reference, with bounded timeout; uncertain outcome stays pending.',
 'Ledger and reconciler: append balanced entries atomically; compare provider settlement records and flag mismatches without deleting history.'
],
'search-autocomplete':[
 'Suggest API: enforces minimum/maximum prefix length, normalizes by locale, and queries a bounded top-k index.',
 'Aggregation pipeline: privacy-filtered counts become versioned term scores; suppress low-volume sensitive results.',
 'Index publisher: builds immutable candidate snapshot, validates coverage, then atomically swaps active reference and supports rollback.'
],
'distributed-file-storage':[
 'Metadata API: enforces owner/role checks and version preconditions; publishes changes only after blob verification.',
 'Blob storage: stores immutable checksum-addressed or unique-key objects and supports multipart upload, range download and integrity checking.',
 'Sync and GC: devices fetch durable cursor-based metadata deltas; garbage collection waits for reference checks and an in-flight safety window.'
]
};
export const caseTradeoffs={
'url-shortener':['Separate fast redirects from slow analytics.','Popular links can overload one cache key; expiration and abuse require ongoing maintenance.'],
'messaging-application':['Durable messages and cursor replay support offline users.','Per-conversation partitioning can hotspot huge group chats; connection gateways require heartbeats and reconnect logic.'],
'video-streaming-platform':['Independent transcode capacity and edge caching scale distinct workloads.','Multiple qualities multiply blob storage and encoding cost; cache misses consume origin bandwidth.'],
'social-media-feed':['Hybrid fan-out handles different author popularity while keeping most reads fast.','Derived inboxes are eventually consistent and may require rebuilds after event loss.'],
'ride-booking-platform':['Geo lookup reduces candidate search while atomic reservation prevents conflicting assignment.','Stale coordinates and concentrated demand can reduce match quality.'],
'e-commerce-system':['Decouples read-heavy catalog from transactional checkout and fulfillment.','Reservation lifecycle and incomplete payment states complicate recovery.'],
'notification-service':['Independent channel queues isolate drops and spikes.','Provider delivery guarantees differ; retries may increase duplicate risk.'],
'payment-system':['Durable intents and an immutable audit trail aid recovery and reconciliation.','Provider timeouts and compliance obligations require operational controls; ledger coordination adds latency.'],
'search-autocomplete':['Prefix index delivers bounded fast reads and supports safe version rollback.','Precomputed candidates increase storage and can lag trending queries.'],
'distributed-file-storage':['Separating blob and metadata planes makes large-file traffic independent of transactional metadata.','Reconciliation, permission validation, garbage collection and version conflicts are nontrivial.']
};
