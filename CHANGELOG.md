# Changelog

All notable changes to this repository are documented here.

The format is based on Keep a Changelog and this project follows Semantic Versioning.

## [Unreleased]

## [0.6.11] - 2026-12-06

Security updates to the web app's libraries.

### Security
- **The npm dependencies of `frontend_app` are updated** (`pnpm update`), closing the remaining `pnpm audit` findings in `react-router`, `dompurify`, `minimatch`, `glob`, `terser` and `postcss-selector-parser`. The overrides for `glob`, `minimatch` and `postcss-selector-parser` are raised, and the audit no longer needs any ignored advisories. Security Guard's frontend audit passes again.
- The desktop app's `@tauri-apps/*` packages stay on the minor versions of their Rust crates.

## [0.6.10] - 2026-12-06

Security updates to the server's libraries.

### Security
- **The backend's Rust dependencies are updated**, closing three RustSec advisories: `cookie` 0.18.1 (private cookie nonces could repeat in processes that fork, RUSTSEC-2026-0594), `quinn-udp` 0.5.15 (a receive loop could spin after a truncated datagram, RUSTSEC-2026-0538) and `url` 2.5.8 (stack overflow in `Url::origin()` on nested `blob:` URLs, RUSTSEC-2026-0592). Security Guard's audit passes again.
- The desktop app's Rust dependencies are updated too.

## [0.6.9] - 2026-11-22

Saving no longer fails with "attachment not found".

### Fixed
- **Saving failed with "attachment not found".** After every save the editor replaces the map's thumbnail in the vault list and deletes the old one. If the old thumbnail had already been removed, for example from another tab, that delete failed, and so did every save after it, although the map itself had been saved each time. The old thumbnails are now looked up on the server, and a failed clean-up no longer fails the save. Thumbnails left behind by the failed saves are removed on the next save.

## [0.6.8] - 2026-11-08

Decrypted previews and vault labels no longer stay on disk.

### Security
- **Decrypted vault previews stayed on disk.** The thumbnails in the vault list are drawn from the decrypted map, node texts included, and were cached in the browser's or desktop WebView's local storage, which is written to disk as plain text and was never cleared on lock or logout. The cache is now kept in memory only and is dropped on lock and logout; any cache an earlier version left behind is deleted on the first start. So that the list in local mode still shows thumbnails after a restart, each local vault's preview is now written as an encrypted file beside the vault and decrypted when the list opens. A local vault saved by an earlier version shows the "Open and save this vault to create its preview" placeholder until it is opened once. Reported against the FOSS edition by chyde80 (GHSA-3fq6-35q6-xcp9); the same code shipped here.
- **Vault colours and labels in local mode are encrypted at rest.** The colour and labels of each local vault, and the label library the editor's tags use, were kept in plain text as well. They are now stored encrypted with the profile's key, like vault titles and notes, and are re-encrypted when the password is changed. Existing colours and labels are carried over on the first unlock. In server mode the label library is no longer mirrored to local storage; it is read from the account settings each session.

## [0.6.7] - 2026-11-05

Copy, cut and paste nodes.

### Added
- **Copy, cut and paste nodes.** ⌘C/Ctrl+C copies the selected branch (or several), ⌘X/Ctrl+X cuts it, and ⌘V/Ctrl+V pastes it as a child of the selected node. Pasting a cut puts the same nodes back, files and all; pasting a copy makes new ones. Also in the right-click menu, and as buttons in the Standard and Large toolbars. A picture on the clipboard still pastes onto the node as before.

### Fixed
- **Links to other apps.** A link such as `obsidian://open?vault=…` or `zotero://…` on a node opened as a broken web address, because `https://` was put in front of it. Links with their own scheme now open in the app they belong to.
- **Note popup in light mode.** Hovering a vault in the list view showed its note in a dark box with dim text. It is light now, like the rest of the page, as are the panels on the shared-vault page and in the encryption and subscription dialogs.

## [0.6.6] - 2026-11-04

Light mode is easier to read.

### Fixed
- **Messages and captions in light mode.** Success, warning and error messages kept their dark-mode colours, pale text on a white card. Each now has a light-mode shade. Dates, descriptions and other secondary text are darker as well.
- **Switches and ticked tasks in light mode.** The "Always on" switch on the shortcuts card was invisible when off, and a ticked box in a note looked empty, both while reading and while writing. Buttons on the accent colour show white text again, and the keys on the shortcuts card are lined up as a table.

## [0.6.5] - 2026-11-02

Security updates for the server and the app. Nothing changes in how they work.

### Fixed
- **Backend dependencies.** `rustls` 0.23.46, `rustls-webpki` 0.103.16, `webpki-root-certs` 1.0.11, `quinn-proto` 0.11.19, `tokio` 1.54.1, and the AWS S3 SDK 1.157 with `aws-sigv4` 1.6.4, which moves `crypto-bigint` from 0.5.5 to 0.7.10 (RUSTSEC-2026-0338/0340/0343/0346–0349/0382/0383/0385/0387). `quinn-proto` is in the lockfile only and is not compiled into the server.
- **App and admin dependencies.** `dompurify` 3.4.17, `vite` 6.4.5, `vitest` 4.1.12, and overrides for `undici`, `fast-uri`, `serialize-javascript`, `minimatch` and `glob`. The DOMPurify advisories need `SAFE_FOR_TEMPLATES`, `IN_PLACE` or hooks, none of which the app uses. `deepmerge` (GHSA-gcqx-w48m-w2h4, build-time only, no fixed release) is ignored in the audit.

## [0.6.4] - 2026-11-02

Zooming and moving the map on a phone feel natural, nodes can be moved by
touch, the vault list is compact on phones, and editing a node puts the cursor
after its text.

### Added
- **Move nodes on a touch screen.** Now that one finger moves the map, nodes have their own gesture. Hold a node still for a moment until it lifts, then drag it. Drop it on another node to make it a child of that node, or anywhere else to place it there.

### Changed
- **A tidier vault list on phones.** Each vault card on a phone is now about a third of the screen. The actions sit behind one ⋯ button, the preview is smaller, and the colour, note, labels and versions fold away under Details, with their own Save button. Phones always show the cards; the table view stays on larger screens.
- **Drag the map from anywhere.** On a phone or tablet, moving the map only worked if your finger started on empty canvas, which a full map may not have. A one-finger drag now moves the map wherever it starts, nodes included; tapping a node still selects it. After a pinch, the finger left on the screen keeps moving the map.
- **Editing a node continues from the end of its text.** Opening a node for editing put the cursor before its text. It now goes after the last word, ready to keep writing.

### Fixed
- **Moving a node no longer selects text.** On iPhone and iPad, holding a node to move it also started the system text selection, which spread blue highlighting across the map while dragging.
- **Zoom stays centred.** Pinching on a phone or tablet used to zoom towards the left edge of the map, so what you were looking at slid away. The map now zooms around the point between your fingers and follows them as they move. The zoom buttons and the + and − keys zoom around the middle of the screen, and Ctrl or ⌘ with the scroll wheel zooms around the pointer.
  On iPhone and iPad the browser also zoomed the whole page at the same time; the map canvas now handles every touch gesture itself.

## [0.6.3] - 2026-10-07

Pictures in three sizes, and hand-placed nodes stay where you put them.

### Added
- **Pictures on nodes in three sizes.** Right-click a picture and choose Small, Medium or Large. The pixel size of each can be set per map with the “…” next to them. Larger pictures are drawn from the original, so they stay sharp, and the map file does not grow.
- **Interface size.** Settings → Interface → Interface size makes the whole window larger, from 100 to 200 %. Useful on small high-resolution screens.

### Changed
- **Pictures no longer weigh down the map.** In the desktop app's local mode, the original of every attached file is now kept beside the map instead of inside it, so a map with many photos saves and undoes as quickly as one without. Existing maps are converted the first time you open them; an export still carries everything.

### Fixed
- **Adding a node no longer moves the ones you placed by hand.** A new child or sibling used to snap the whole branch back to the automatic layout. Hand-placed nodes now stay put, and the new node goes next to its neighbours.
- **Pasting a picture works on Linux.** Ctrl+V with a copied image now puts it on the selected node on Linux too. The Image button tooltip mentions the shortcut.
- **Vault previews stay after leaving the editor.** Going back to the vault list from a map left every card without its preview until the next unlock.
- **Importing into a local vault works again.** In local mode, importing a file asked the server instead of the local store and failed with “missing Authorization header”.

A map opened by this version keeps its attachment originals in `vaults/attachments/<map id>/`. An older version still opens it and shows the pictures, but not the originals behind them.

## [0.6.2] - 2026-09-28

A PDF attached to a board was stored empty, text typed into a node jumped away
from it in Safari, and the server image carries far fewer advisories.

### Fixed
- **A PDF attached to a board was stored empty.** pdf.js transfers the buffer it is handed to its worker, so the caller's array comes back detached and zero-length. `handlePickPdf` rendered the thumbnail first and then encrypted and uploaded the very same array, which by then held nothing: the card showed a correct preview while the stored attachment was empty. On a later visit the board re-fetched it, failed to render, and swallowed the error as non-fatal, so the preview simply went missing with nothing said. pdf.js is given a copy now. Measured in a browser: 22,566 bytes in, and the caller's array was 0 bytes afterwards before the fix. **PDFs attached before this release are already stored empty and cannot be recovered** — check with a query for attachments of type `application/pdf` whose size looks wrong. `frontend_app/src/utils/pdfThumbnail.ts`, with a regression test.
- **Typing more than a word or two into a node moved the text off the node, in Safari.** The edit field is a textarea inside an SVG `<foreignObject>`, sized from the node's *committed* text, so it stayed at the size the node had before editing began — for a new node the 80px minimum — and anything longer overflowed a fixed, scrollable box. WebKit then painted that overflowing control outside its `foreignObject`, far from its node, so the text appeared near the top of the canvas while the node looked empty. The field is measured from what is being typed now. It also makes long text less cramped in every other browser. `packages/mindmap-core/src/geometry.ts` (four new unit tests), `frontend_app/src/components/MindMapEditor.tsx`.

### Changed
- **The server image no longer installs the `ca-certificates` package.** Doing so also pulled in openssl and pcre2, and nothing in the image uses either: there is no openssl crate in the backend's dependency tree — TLS is rustls over aws-lc, linked statically — and the only thing wanted from the package was the bundle `rustls-native-certs` reads, which is now copied in as a file. Scanning the published image gave 3 critical and 14 high advisories; it now gives 2 and 9, which is what `debian:bookworm-slim` carries on its own, in packages nothing here runs. `backend/Dockerfile`.

## [0.6.1] - 2026-09-15

PNG and PDF exports contain the whole map.

### Fixed
- **PNG and PDF exports left out whatever was scrolled out of view.** The export was sized to the editor window, so a map larger than the window, or panned away from its edges, came out cropped. `renderSvgToCanvas` now measures the map with `getBBox()`, frames it with padding and room for the watermark, and replaces the editor's pan and zoom on the clone. Text keeps the editor's font instead of falling back to a serif, and the scale drops below 2× on very large maps so the canvas stays within WebKit's limit. `frontend_app/src/utils/pdfExport.ts`.

## [0.6.0] - 2026-09-09

Federated sign-in, trusted devices, and a reworked auth surface.

**Two upgrade actions.** `TRUST_PROXY_HEADERS` no longer does anything and is
not carried over — set `TRUSTED_PROXY_CIDRS` instead, or every client behind
your reverse proxy shares one sign-in allowance. Set `PUBLIC_BASE_URL` if you
intend to use single sign-on. Both are described below.

It also carries the import/export overhaul that had been sitting unreleased: a
lossless native format, a markdown importer that reads its own exporter,
byte-compatible FreeMind output, and a test gate in CI so the "export loses
formatting" class of bug cannot ship again.

### Added
- **Single sign-on through any OpenID Connect provider.** Authentik, Keycloak, Entra, Google, or anything else that speaks OIDC. Providers are added in the admin console under Settings → Single sign-on; the callback URL to register at the provider is shown there. Authorization code flow with PKCE, a single-use `state`, and a `nonce` bound to the request; the ID token is verified on signature, issuer, audience, expiry and nonce. Accounts link on `(provider_id, subject)` and **never** on email, because an address can be reassigned to a new employee. `routes/oidc.rs`, `routes/oidc_client.rs`, `middleware/oidc_flow.rs`.
- **A vault passphrase step for federated accounts.** An identity provider proves who someone is; it cannot decrypt their vaults. A new federated account has no keys until the browser derives them from a passphrase the server never sees, so first sign-in ends on a screen that asks for a username and that passphrase. `models/oidc.rs`.
- **Trusted devices.** "Remember this device" on the unlock screen stores a copy of the master key encrypted under a non-extractable key held in that browser. The server keeps ciphertext it cannot open. Opt-in per device, revocable, and cleared automatically when credentials are rotated, since every stored copy is encrypted under the old key. `models/unlock.rs`, `crypto/trustedDevice.ts`.
- **A local Keycloak profile** for trying the flow without an external provider: `docker compose --profile sso up -d keycloak`. Development only — it publishes a test identity provider with a published admin password. See `docs/DEPLOYMENT.md#federated-sign-in-sso`.
- **`AUTH_VERIFY_CONCURRENCY`**, bounding how many credential verifications run at once. The per-address limits are keyed on the thing a distributed attacker spreads across; this is not. It also moves Argon2 off the async executor, where it had been blocking a runtime worker per verification. Defaults to one per core.
- **A separate allowance for salt lookups** (`lookup_rate_limit_per_minute`, default 120). A lookup is one indexed read and a vault unlock spends one, so sharing the sign-in budget meant a burst of page reloads could lock a user out of signing in.
- **A native, lossless map format (`.mmvault`).** Every other export is an interchange with a third-party app and drops fields the editor can set — icons, progress, dates, tags, pictures, attachments. `.mmvault` is the application's own: a versioned JSON envelope (`mindmapvault-tree`, v1) that carries the tree verbatim, so export → re-import loses nothing. It is listed first in both the export and import menus. `utils/mmvaultFormat.ts`.
- **A round-trip fidelity suite** (`utils/__tests__/roundTrip.test.ts`). A fixture tree sets every field the editor supports; each format is exported and re-imported, then diffed against a per-format fidelity mask that declares what it can carry. A format that silently drops a field it claims to keep now fails the build.
- **A compatibility suite for real source-software files** (`utils/__tests__/compat.test.ts`). It proves the importers can read files the *actual* applications write — FreeMind's `<font>`/`<attribute>` children, FreePlane's `richcontent` node text and `BACKGROUND_COLOR`, WiseMapping's `order`/`CDATA` notes, both XMind layouts (Zen `content.json` and XMind 8 `content.xml`), and Obsidian tasks/callouts/wiki-links. Eleven real maps from the freeplane.org gallery plus a genuine FreeMind 1.1.0 export are committed fixtures.
- **A CI workflow** (`.github/workflows/ci.yml`) that runs on every pull request and push to `main`. A frontend-app job type-checks, runs the vitest suite, and runs the import/export round-trip gate; a frontend-admin job builds; a backend job runs `cargo check` and `cargo test`. Previously no workflow ran the frontend tests.
- **A release gate** (`scripts/check_import_export_roundtrip.mjs`) that runs the round-trip and compatibility suites and blocks on a regression.

### Changed
- **`TRUST_PROXY_HEADERS` is replaced by `TRUSTED_PROXY_CIDRS`** and is **not** carried over. The old setting believed the left-most `X-Forwarded-For` entry, which the caller writes — an instance running with it on could be stepped around with one header. List your proxy's address ranges instead; the client is then the first hop, counted from the server outwards, that is not one of them. An upgraded instance that had the old flag set logs a warning at startup and behaves as though nothing is trusted, which throttles everyone behind the proxy as one client until the new setting is filled in. That is deliberate: the alternative was to keep a bypassable limit running quietly.
- **`PUBLIC_BASE_URL`** is read for the first time. Federated sign-in needs it to build a redirect URI matching the one registered at the provider; it cannot come from the `Host` header, which the caller chooses. Sign-in fails with a clear error when it is unset.
- **The per-address limits are token buckets, not fixed windows.** A window reset on a boundary allowed twice the limit in the seconds either side of one, then nothing for the rest of the minute. The retry-after reported is now the time to earn one token.
- **Failed sign-ins are counted per credential, not per account.** A no-op today, since password is the only kind. It is here because an account will later hold a password and a federated identity at once, and locking the account on failed passwords would let an attacker who cannot guess the password deny the user their federated sign-in instead.
- **Basic OIDC sign-in is part of this AGPL server**, not the enterprise overlay. `README.md` and `docs/SURFACE_OWNERSHIP.md` are updated: directory sync, group and role mapping, and audit overlays remain enterprise.
- **Encrypted FreeMind/FreePlane branches are explicitly out of scope.** A password-protected branch stores its children encrypted in `ENCRYPTED_CONTENT`, and the password is not in the file — so "importing" it means prompting for a password, which is a feature, not a parser fix. Rather than dropping the locked subtree silently, the importer now marks the node with a `🔒 Encrypted branch` note so the hidden content is visible.
- Frontend unit tests now stand at 209, including the new round-trip and compatibility suites.

### Fixed
- **`GET /api/auth/salt` no longer reveals whether an account exists.** It answered `404` for an unknown username and `200` with the salt for a real one — the same oracle `/login` was already careful to avoid, one route away. Unknown usernames now receive a deterministic pseudo-salt, keyed on a secret derived from `JWT_SECRET`, of the same length and shape as a real one.
- **Unlocking a vault no longer spends the anonymous sign-in allowance.** It called `/auth/salt` and then `/auth/login` — two calls against the budget meant for strangers, made by someone already signed in, on every page load. It now reads the authenticated key bundle instead. A wrong passphrase is caught locally by the AES-GCM tag.
- **A federated account cannot be password-signed-in.** An account with no stored hash is refused before the comparison, so an empty hash is never treated as a credential and failures against a password it does not have cannot lock it.
- **The keyboard shortcuts card showed every shortcut against the wrong action.** `.mm-shortcuts-group-label` had no rule, so each group heading consumed one grid cell and shifted every key/label pair after it, swapping the columns. It also gains an "Always on" switch and remembers where it is dragged.
- **The Export menu, the colour and icon pickers, and the Labels dialog close when you click away from them.** Only a canvas click cleared them, so they hung over the toolbar or the status bar.
- The toolbar group above the Export button said "Output" while the button, its tooltip and the ribbon tab all said "Export".
- **The markdown importer could not read its own exporter.** The exporter wrote a rich structured dialect — `[75%]`, `:icon:`, `Tags: #…`, `📅`, `🔗 <url>`, `📎`, `>` notes — but the importer was a generic Obsidian parser that understood none of it, so a map exported to Markdown and re-imported lost its notes, tags, dates, links, and progress, and grew a spurious wrapper node. The importer now reads the dialect back (and unwraps the export's root), while leaving generic Obsidian notes untouched.
- **FreeMind export was not byte-compatible with FreeMind.** It emitted an XML prolog FreeMind never writes, attributes in insertion order, and UTF-8 text. It now follows the format FreeMind actually writes: no prolog, the fixed FreeMind comment, `<map version="1.1.0">`, attributes in alphabetical order, pure-ASCII escaping with `&#xHH;` numeric entities for non-ASCII, `POSITION` only on the root's direct children, and LF newlines with no indentation.
- **Rich-text node labels lost word boundaries.** The importer's HTML stripper decoded the named entities but not numeric character references, so a non-breaking space written as `&#160;` — which FreePlane emits inside rich text — survived as literal text and glued words together. Numeric references (`&#xHH;` and `&#NNN;`) are now decoded. Surfaced by the real freeplane.org maps.

### Security
- Argon2 verification is bounded and off the async executor, so a flood of sign-in attempts can no longer starve the runtime of workers.
- The admin API never returns a configured OIDC client secret. The response carries `has_client_secret`; an empty secret on save means "keep the stored one", so editing a provider's name cannot silently blank its credential.
- An email claim is stored only when the provider states it verified it, and is never used to find an account.

## [0.5.3] - 2026-09-07

A What's New tab, a canvas colour the rest of the editor follows, and the Lean
toolbar put back together.

### Added
- **A "What's New" tab in Settings**, driven by `frontend_app/src/changelog.ts` the way the other two apps already were. Keep `APP_VERSION` equal to `package.json` and to the newest entry on every release.
- **A canvas background of your choosing**, in Settings → Appearance: ten presets, a colour picker, and "Match theme" to hand it back. Nodes, toolbar, status bar, notes and shortcut panels are all mixed from that colour, so a green canvas no longer leaves slate-blue nodes floating on it. The canvas decides light or dark rather than the app theme, so a pale background gets dark text either way; the accent colour is left alone, and PNG/PDF exports pick the background up automatically.
- **A URL button in the toolbar.** The Insert tab is now grouped Content / Links / Files, with the vault link and the web link together.
- **Issues and Discussions links in Settings → Help**, alongside the repository and the self-hosting guide.

### Fixed
- **Lean density left the toolbar empty.** Lean hides every button not marked essential, and none were — so the row came up with nothing in it but the overflow. Undo, redo, add child, add sibling, delete, notes and search are back, matching the FOSS build.
- **The settings gear was unreachable at Lean density**, and the theme toggle with it: both sat in a toolbar group that Lean hides, and the gear then needed marking essential to survive the rule that hides everything else.
- **The theme toggle and settings gear were missing entirely at Large density.** They were rendered only when the density was *not* Large, so switching to the ribbon lost them; they now sit in the nav row.
- **Task checkboxes could not be ticked in read mode.** The markdown renderer draws GFM task lists as disabled checkboxes. Clicking one now rewrites the note, and the editor is kept in step so switching back to write mode does not show — and then save — the older text.
- **A bare `[x]` or `[ ]` was not a checkbox.** Only the bulleted form counted; both are now drawn and toggled in the live editor and in read mode, with the note keeping the text as typed. Task syntax inside a fenced code block stays literal.
- **A reveal toggle on the admin console's token field**, the last password input in the repository without one.
- The overflow menu listed Notes twice — once in the row, once in the menu — and ordered its entries differently from the other apps.

### Changed
- **Settings tabs follow one order across the three apps**: Account, Appearance, Interface, What's New, Help. Sections inside them follow too — the Appearance section holding the autosave control is called Autosave rather than "Editor".
- **Settings → Help points at the repository rather than the maintainer's inbox.** A self-hosted instance's support path is its own operator plus Issues and Discussions, where the next person with the same problem can find the answer. Email support belongs to the hosted product.
- The `support` settings tab id is now `help`, matching the other apps.

## [0.5.2] - 2026-09-05

A security fix in the guided installer, a node-to-vault link, and four bug
fixes. Release notes: `docs/RELEASE_0.5.2.md`.

### Security
- **The installer could leave an instance running on secrets published in this
  repository.** It copied `.env.deploy.example` to `.env.deploy` before
  prompting, then offered those placeholders as the value to keep, so an install
  where the operator accepted the defaults kept `JWT_SECRET` and
  `ADMIN_API_TOKEN` values anyone can read. Placeholders now count as absent and
  the generated secret is used. **Check `.env.deploy` for values starting
  `replace_with_` and rotate them** — see the release notes.
- **The server refuses to start on a placeholder secret**, rather than booting
  unprotected. This will stop an affected instance on upgrade, which is the
  intent.

### Added
- **Link a node to another vault.** Right-click → Link to Vault…, the Link
  button in the toolbar's Content group, or Ctrl+K / ⌘K. The node draws a strip
  naming the target, and clicking it opens that vault.

### Fixed
- **Edits made while a file uploads are no longer discarded.** Six async paths
  rebuilt the map from a copy taken before the upload began.
- **An update no longer silently discards local Compose edits.** Modified
  `docker-compose.yml` and `garage.toml` are backed up to `.bak` first.
- **Nodes carrying a vault link are no longer 18px too tall**, from a footer
  strip the layout reserved and nothing drew.
- **An export with a blank title is no longer named `.md`** with no stem.
- **One corrupt local label entry no longer empties the whole vault list.**

### Changed
- The node measurement, layout, tree operations, history, viewport and drag
  geometry moved into `packages/mindmap-core` and `components/mindmap/`, with
  136 frontend tests where there were none. The Postgres store split by domain
  behind five traits. No behaviour change intended; the fixes above are the
  drift these splits exposed.
- Dropped `@xyflow/react` and the orphaned `MindMapNode.tsx`, which nothing
  imported.

## [0.5.1] - 2026-09-03

A reworked toolbar with three densities, and a fix for version history, which did
not work on the object store this repo's own `docker-compose.yml` ships. Release
notes: `docs/RELEASE_0.5.1.md`.

### Added
- **Three interface densities.** *Lean* strips the chrome back to the canvas,
  *Standard* is the familiar layout, and *Large* captions every button and groups
  them under a ribbon with Home, Insert, View and Export tabs. Each preset sets
  defaults for the status bar, captions and shortcut hints, and each of those can
  be overridden individually without leaving the preset.
- **Dockable colour and icon trays**, which can sit against any edge of the canvas.
- **Two keyboard layouts**, FreeMind and Mac. `Mod` resolves to the current OS
  regardless of the layout chosen, so a Mac user on the FreeMind layout still gets
  ⌘ rather than Ctrl. Shortcut hints can be shown on the buttons themselves.
- **A Settings → Interface tab.** Settings now opens on Account, uses toggle
  switches rather than checkboxes, and What's New sits between Interface and Help.
- **Version history is reachable from the editor**, alongside the other
  vault-scoped buttons, which are now grouped together.

### Fixed
- **Version history was broken on any store without S3 object versioning.** Vault
  blobs were kept as versions of a single object key, which Garage — the store in
  this repo's own `docker-compose.yml` — does not implement. It accepted a version
  id on upload and ignored it on download, answering with the current bytes and a
  200, so loading an older version appeared to do nothing. Every save now writes its
  own object at `<key>/v/<version-id>`, and a version id is minted by the server
  instead of read from an `x-amz-version-id` header. Existing vaults are migrated at
  startup; historical versions that a store never actually kept are removed from the
  history rather than left in the list unloadable. ([#4](https://github.com/mindmapvault/mindmapvault-server/issues/4))
- **Every version showed 0 B.** Listing versions asked the object store for their
  sizes and fell back to zeroes when the call was unsupported. Sizes are recorded
  when a version is written, so the list no longer contacts the store at all.
- **`confirm-upload` accepted uploads that never happened.** The check only tested
  that the version id was a non-empty string. It now confirms the object with
  HeadObject.
- The export dropdown, the node context menu and the shortcut panel could be drawn
  partly outside the window. They are measured and moved to fit, and a context menu
  near the bottom of the screen opens upward.
- A node with a fill colour looked unselectable: the selection border was drawn
  under the node's own colour.
- A node's colour cascaded down the tree. It now paints only its own incoming line.
- The version number beside the vault name follows the version actually on screen
  rather than always showing the newest.
- Every password field has a reveal toggle, including the vault unlock dialog.
- **Attach file** and **Vault files** opened different dialogs for the same job.
  Attach now opens the vault dialog, so attaching to a node gets the upload button
  and drop area it did not have.

### Added
- A storage self-test at startup: writes, reads back, compares and deletes a probe
  object. A store that accepts a write and serves something else is otherwise
  indistinguishable from a working one until a user loses data.
- A PostgreSQL advisory lock around the migration, so replicas sharing a database
  can be restarted together without racing each other through it.

### Changed
- Attachment and share uploads no longer require a version id to be reported back,
  since each already occupies its own key. This is what R2 needs — it returns no
  version id at all.
- `MinioClient` is now `S3Store` in `db/s3.rs`, and the `minio_object_key` /
  `minio_version_id` columns are `object_key` / `current_version_id`. The server
  does not assume it is talking to MinIO. The JSON field names are unchanged, so
  existing clients keep working.

## [0.5.0] - 2026-09-02

The first release that changes what a map looks like rather than what the
server does with it — plus two fixes for bugs that could lose work, both found
while building it. Release notes: `docs/RELEASE_0.5.0.md`.

### Added
- **Pictures on the nodes themselves.** Add one from the node's context menu, by dropping an image onto a node, with Ctrl+V, or with **Alt+K** — the shortcut FreeMind uses for the same thing. A thumbnail is drawn on the node at its own aspect ratio inside a 64×64 box — no crop, no letterbox — and clicking it opens the full-resolution original. The thumbnail lives inside the map, so it inherits the vault's encryption, needs no request to render, and appears in the vault-list preview and on a shared link with nothing fetched at all. The original is kept as an ordinary encrypted attachment; a node whose original has been deleted still shows its picture, and only click-through stops working. PNG and PDF exports include the pictures; the text formats (Markdown, FreeMind, Freeplane, XMind, WiseMapping) drop them.
- `POST /api/mindmaps/{id}/attachments/{attachment_id}/copy` — duplicates an attachment inside a vault by copying the ciphertext in object storage. Nothing is uploaded and nothing is decrypted; the copy counts against the quota like any other file.
- **A reveal toggle on the password fields** of the sign-in and sign-up forms. This password is the encryption key and nobody can reset it, so being able to check what was typed is the cheapest guard against locking yourself out of your own vaults.
- `tests/ui/node-images.mjs` — the whole surface driven in a real browser: every way to add a picture, replace, remove, undo, the aspect-ratio and size-cap rules, layout, the glyph surviving into the exported SVG and the vault-list preview, and a duplicated subtree getting its own stored copies.

### Fixed
- **Duplicating a node shared its files with the original.** `duplicateNode` gave the copy new node ids but left the attachment ids alone, so both nodes pointed at one stored file and deleting either one's file silently broke the other. The duplicate now gets its own copy of every file.
- **An attachment upload discarded unsaved edits.** Refreshed attachment references were fed back through the editor's `initialTree` prop, which the editor treats as a document to load — so it reset its whole working tree, history included, throwing away everything changed since the vault was opened. Including, for an upload, the change being made at that moment.

## [0.4.1] - 2026-09-01

A note editor worth writing in, and the fix that makes an upgrade actually
reach the people using the server. Release notes: `docs/RELEASE_0.4.1.md`.

### Added
- **Notes are now an Obsidian-style live-Markdown editor** (ported from the FOSS app, 0.3.32). Markdown renders as you type and the syntax reappears only on the line the caret is in, so there is no second preview pane and nothing to toggle to see what you wrote. Headings, emphasis, quotes, code, links, task checkboxes you can click, and images rendered inline — attachments included, resolved from `attachment://` to the decrypted blob. Enter continues a list, Tab indents, Ctrl+B/I/K do the obvious. Write/Read still exist for reading a long note, on the button or Ctrl+E. The stored note is plain Markdown, byte for byte what was typed. CodeMirror loads as its own chunk the first time a note is opened, so the editor bundle is unchanged for everyone else.
- Notes autosave. The Save button is gone, along with the way it lost work: closing the dialog or pressing Escape now writes what is on screen. The header says Saving…/Saved.
- The note dialog is one screen instead of a stack. Labels and attachments moved behind a **Details** disclosure, collapsed by default, which is also where Delete note lives; the writing surface gets the window.
- `tests/ui/note-editor.mjs` — the editor driven in a real browser: markers hidden and revealed by the caret, a task checkbox ticked, list continuation, an uploaded image resolved to a blob URL, the Read↔Write round trip, autosave surviving Escape, and the note round-tripping through the encrypted vault.

### Fixed
- **An upgraded server kept serving the old app.** The service worker registered with no update callback, so a new release installed itself and then waited indefinitely — every user stayed on the build they first loaded until they happened to hard-reload. The app now offers a Reload when a new version is waiting. `index.html`, `/admin/` and `sw.js` are also served `no-cache` (hashed assets keep a one-year `immutable`); without that the entry point could be cached and go on requesting the previous release's filenames.
- The vault-files dialog closes on Escape, like every other dialog in the editor. A pending delete or revoke confirmation takes the Escape first.
- Removed `MobileMindMapEditor.tsx`: dead code that nothing imported, kept building and had to be edited in step with the real editor. Its unreachable "Download .mmv" button — never wired to anything — goes with it. The touch editor is `MindMapEditor`'s own mobile branch and is unaffected.
- The sign-in page reported **APP v0.3.33** on a 0.4.0 release: `frontend_app/package.json` was missed in the release bump.

## [0.4.0] - 2026-09-01

The jump from 0.3.x marks the first release where the whole account
lifecycle works self-hosted: sign up (open or by invite), administer, change
your password, leave. Release notes: `docs/RELEASE_0.4.0.md`.

### Added
- **Changing your password works now, from the settings hub's Account screen.** It was disabled on purpose: the old flow re-encrypted titles and keys but never re-wrapped attachment file keys, which are derived from the password — one password change and every attachment was unreadable forever. The rebuilt flow (design: `docs/PASSWORD_ROTATION.md`) re-encrypts everything the password protects — both private keys, every title and note, and every attachment's wrapped file key, pending uploads included — entirely in the browser, and commits it in one all-or-nothing transaction. Attachments written before v0.3.22 with the legacy key wrap are upgraded to the current format in the same pass. Vault contents, version history and shares are untouched: they are keyed to the key-pair or a share passphrase, neither of which changes.
- **Every other signed-in device is signed out by a password change.** Tokens now carry the key generation they were issued under; a session from before the change is refused on any write and on token refresh — instead of silently saving titles and uploads under keys that no longer exist — and signs back in with the new password. Sessions from before this release get the same treatment once their access token expires.
- **An interrupted password change tells you the truth.** If the connection dies mid-change, the app checks which Argon2 salt the server is handing out — the change always mints a fresh one — and reports definitively whether the new password took, instead of guessing.
- `GET /api/auth/rotation-manifest` — one snapshot of everything a rotation must rewrite; `POST /api/auth/rotate-credentials` now takes (and requires) the re-wrapped attachment keys. The server refuses any bundle that would leave a title, note or attachment under the old key.
- Tests: `tests/endpoints/password-rotation.mjs` (the contract — coverage, atomicity, stale sessions, the salt probe) and `tests/ui/password-rotation.mjs` (the real client crypto in a browser, legacy-wrap upgrade included).

- **A settings hub in the app, reached from a gear in the toolbar.** Three screens: **Account**, **Appearance** and **Help**. It replaces the theme popover, which had grown into a single scrolling column holding accent colours, autosave, auto-logout, the install button, support links and account deletion — with the delete-account form widening the whole popover whenever it was available.
- **Your name and email can be filled in from the app.** The server has had `GET`/`PUT /api/auth/profile` since before this repository was split out, and the admin console has always shown and searched those fields, but nothing in the app could set them. The Account screen now does, and says plainly what most of this product does not have to: unlike your vaults, these three fields are stored unencrypted and are visible to whoever runs the server.

### Changed
- Light and dark mode, the accent colour and autosave now live on an **Appearance** screen with room to explain each one, rather than stacked in a dropdown. The theme toggles already in the vault-list and editor toolbars are unchanged.

### Security
- What a password change does **not** do, stated so nobody assumes otherwise: it does not rotate the key-pair (a compromised key-pair is not healed by a new password), and there is still no password reset — the server holds nothing that could recreate the keys. The Account screen says so in the place someone goes looking for the reset button.

### Fixed
- **The password-rotation transaction was not isolated.** The backend runs every handler on one shared PostgreSQL connection, so the rotation's `BEGIN`/`COMMIT` could sweep a concurrent, unrelated write into its transaction — and roll it back with a failed rotation. Rotation now runs on its own dedicated connection, with the version check and completeness checks inside the transaction under a row lock, rather than before it.
- **The guided installer could not run on macOS.** `scripts/publish_dockerhub/setup.sh` used `${var,,}`, which needs bash 4; macOS ships bash 3.2 and the README tells people to run it with `bash setup.sh`, so it died at step 3 of 7 with "bad substitution" on every Mac.
- **The installer exposed Postgres and Garage on every interface.** The 0.3.31 fix that bound those ports to `127.0.0.1` went into the repository's `docker-compose.yml` but not into the installer's copy — the one self-hosters actually deploy. Docker's published ports are inserted ahead of ufw-style firewalls, so those services were reachable from the network regardless of the host firewall. Same for `RUST_LOG`, which still defaulted to `backend=debug` there.
- **The recommended install pulled a stale, amd64-only image.** `scripts/publish_dockerhub/setup.sh` and the default `docker-compose.yml` both pull from Docker Hub, but Docker Hub publishing was removed from the build workflow in May, so everything since went to GHCR alone. Docker Hub's `latest` stopped at v0.3.30 (7 June) and never gained the arm64 half, so a Raspberry Pi, Ampere VPS or Apple Silicon Mac following the documented install failed outright with `no matching manifest for linux/arm64`. Releases now publish the same digests to both registries; a fork without the Docker Hub secrets still publishes to GHCR alone rather than failing. `docs/DEPLOYMENT.md` documents both registries, what each tag means, and how to republish a release to a registry it did not reach.

## [0.3.33] - 2026-08-31

### Added
- **The admin console is rebuilt around the person who runs the server.** Four screens: **Status**, **People** (accounts and invite codes), **Settings** (the rules below), and **Maintenance** (run the cleanup, what to back up, and a log of every change made from the console). Written for someone with a box in a cupboard and a few friends on it, not for a billing department, and styled as an operations tool — one neutral surface, one accent, colour reserved for state that means something.
- **A light theme for the admin console**, following the operating system by default with an Auto/Light/Dark control that overrides it and is remembered per browser.
- **Status reports what a self-hoster actually needs to know.** Free space on the filesystem the container sits on, with warnings at 80% and 92% full, since running out of disk is the failure that loses data rather than merely annoying someone (`STATUS_DISK_PATH` points it at another filesystem when the volumes live elsewhere). Whether Postgres and the object store answer and how long they take, the PostgreSQL version and the database's size on disk, how many objects the bucket holds and their total size, and the server's own memory use where the platform reports it. The bucket total normally exceeds what the accounts add up to, and the page explains why: every vault keeps older versions to roll back to, and revoked shares wait there for the daily cleanup.
- **Invite codes.** Closing sign-ups used to leave no way to add anyone, and there cannot be a "create user" button: registration is zero-knowledge, so the browser derives the account's keys from the password and the server never sees it — nobody but the new user can make their account. The console generates single-use codes instead, shaped `MMV-XXXX-XXXX-XXXX-XXXX` from an alphabet with no look-alike characters because these get read down a phone. Optional expiry, revocable before use, and the link fills the code in for whoever follows it. Typing it by hand works in any casing, with or without the dashes. A sign-up that fails for another reason — a taken username — hands the code back rather than burning it, and while sign-ups are open codes are neither required nor spent.
- **Instance settings, editable from the admin console.** A self-hosted instance had no way to say no: registration was always open, every account had unlimited storage, and the sign-in form could be hit as fast as anyone liked. `/admin/` now has a **Settings** screen for all of it, stored in the database and applied immediately without a restart.
- **Sign-ups can be turned off.** `POST /api/auth/register` is refused and the app hides both the sign-up form and the "create one" link on the sign-in page, so the door is visibly shut instead of opening onto a refusal after a minute of key derivation. Existing accounts are unaffected. A new `GET /api/public/instance` tells the app which it is.
- **A per-account storage limit and a largest-single-file limit.** An upload that would cross either is refused when the client asks to upload, before the bytes are sent, with the usage and the limit in the response body. The storage limit counts what the database records — attachments, share copies, and the files inside them; map blobs live in object storage with no recorded size and are outside the total, and a map's version history is bounded separately by its own version limit.
- **Sign-in throttling.** A per-address limit on sign-in, sign-up and the salt lookup (30 a minute by default), plus a lockout after repeated failed sign-ins against one username (10 attempts, then 15 minutes). Both answer `429` with `Retry-After`, and either can be switched off. A wrong username counts the same as a wrong password — skipping it would make a wrong username measurably cheaper, which is a way to ask the server which accounts exist. The lockout expires on its own because anyone who knows a username can trigger it deliberately.
- **`X-Forwarded-For` is honoured only when the operator turns it on.** Both throttles count per client address, and behind a reverse proxy every request arrives from the proxy; the header carries the real address but anyone can write anything in it. The Settings screen shows which address the current request was attributed to, so a wrong setting is visible rather than silent.
- **Environment seeds for a first boot** — `REGISTRATION_ENABLED`, `USER_STORAGE_LIMIT_BYTES`, `MAX_ATTACHMENT_SIZE_BYTES` and `TRUST_PROXY_HEADERS` set the initial values when the server starts against an empty database, so a new deployment can come up already closed. They are ignored once the settings row exists, leaving the admin console as the single authority rather than two places that can disagree. Effective values are logged at startup, with a warning when registration is open and no storage limit is set.
- Settings changes are recorded in the admin audit trail with their before and after values.
- **`tests/endpoints/instance-settings.mjs`** exercises the settings against a live backend: the switch, both caps, both throttles, the token comparison, and the audit entries. **`tests/endpoints/invites.mjs`** covers the invite lifecycle and the status endpoint.

### Removed
- **Plans, Stripe and access grants are gone from the admin surface**, along with the `/users/{id}/plan-override` and `/users/{id}/access-grants` endpoints and the store methods behind them. None of it did anything on this build: the Stripe fields were never written, and no route read `access_grants` for authorization. The console showed "paid users" and "active subscriptions" that were structurally always zero, and offered grants across `shared_plaintext`, `realtime_collaboration` and `kanban` surfaces this product does not have.

### Fixed
- **The admin console never loaded.** It expected a `feedback` array in the overview response — a hosted-product surface this backend has no endpoints for — and threw on `undefined.filter` immediately after sign-in. Nobody running this build had a working console.
- **The admin console called the wrong server.** With no build-time `VITE_ADMIN_API_BASE` it fell back to `127.0.0.1:8090` and then to the hosted SaaS API, so on any self-hosted install reached by its real hostname the console was asking a domain the operator does not run. It now defaults to the same origin, which is where this image serves both the console and the API.
- **Storage was reported against a plan that does not exist here.** `/api/auth/storage` returned the hosted free tier's 25 MB cap, so a self-hosted user holding more than that was told they were over a limit nothing enforced. Both storage endpoints now report the instance's own limit, or effectively boundless when none is set.
- **The admin bearer token was compared with `!=`**, which returns as soon as it finds a difference. It is now compared in constant time.
- **The app's service worker was swallowing `/admin/`.** Its navigation fallback had no denylist and its scope is the whole origin, so once a browser had opened the app, every later navigation — the admin console included — was answered with the app's own shell, and the operator got the app's sign-in page instead of the console. `/admin/`, `/api/`, `/share/` and `/health` are now excluded, and `release-smoke.mjs` asserts it.

## [0.3.32] - 2026-08-31

### Added
- **Encrypted share links now work.** The web app has shipped the share UI since 0.3.27 — a share tab in the editor, a `/shared/:id` page, and an API client calling `/api/mindmaps/{id}/shares…` — but the backend had no share routes at all, so every share action failed and every share link led to a dead page. The routes now exist: create, upload, complete, list and revoke a share, the same for share attachments, and an unauthenticated `/share/{id}` surface for recipients. A share is a second, independently-keyed copy of the vault, encrypted client-side under a passphrase the server never sees; the server stores ciphertext and serves it to whoever holds the link.
- **The recipient sees the map on a canvas**, drawn with the same renderer the vault previews use, instead of only a nested text outline. The outline is still there, one click away, as a text fallback. The SVG is handed to an `<img>` as a data URI rather than injected into the page — node text is someone else's content and this page is opened by people with no account here.
- **A share can be set to never expire.** The dialog offers it explicitly, with a note that the link then lives until it is revoked; previously an empty or invalid expiry silently produced the same result with nothing saying so.
- **The share dialog was reorganised** into what is shared, the passphrase, and access. The passphrase and its confirmation are masked with a single Show/Hide toggle for both, and pressing Generate reveals them — a generated passphrase you cannot read is a passphrase you cannot send on.
- **Share passphrases can be generated** — the dialog offers a passphrase of roughly 100 bits from an alphabet that drops look-alike characters, refuses anything under 12 characters, and warns that the passphrase must travel separately from the link, must not be the account password, and that the hint is stored unencrypted.
- **A sharing overview in the lobby.** Two cards summarise both directions and filter the vault list when clicked: **I'm sharing** counts the active shares across your vaults, and **Shared with me** counts the vaults you imported from someone's share. Each card appears only when it has something to show. Note what the incoming side can honestly be: a share is a link plus a passphrase with no recipient — the server never learns who opened one — so the only durable record that something was shared with you is a vault you chose to import. Imported vaults are now tagged with a reserved `__imported__` label (the same mechanism as `__board__`, and filtered out of the label chips) to make that grouping possible.
- **Ways to actually reach sharing.** The share panel previously had no entry point on the desktop at all — it opened only from the mobile props sheet or by typing `?secure=shares` on the editor URL. The desktop canvas toolbar now has **Vault files** (F7) and **Share exports** (F8) buttons, and each vault in the lobby gains a share action in both the card and table views, which opens the editor with the share panel already on.
- **`tests/endpoints/share-flow.mjs`** exercises the whole flow against a live backend: the owner path, the recipient path unauthenticated, ownership isolation between accounts, and that revoking removes the stored bytes.

### Fixed
- **Shares carried the vault's own preview thumbnails.** When the editor had no user attachments loaded, creating a share with "include files" fell back to the raw attachment list, which still contains the internal `__vault_preview_*` images — so recipients were handed an artefact that is not theirs to receive and that nobody asked to send. Both code paths now filter preview-role attachments, and both apply the available-status filter.
- **A wrong share passphrase gave no feedback at all.** The unlock error read `err.message`, but a failed AES-GCM decryption throws `OperationError` — an `Error` whose `message` is empty — so the error state was set to an empty string and the banner, which only renders a non-empty message, stayed hidden. Entering the wrong passphrase simply did nothing. All four error paths on the shared-vault page now fall back to a real message when the caught error carries none.

### Changed
- **File extensions now match the product name.** Share exports are `.mmvshare` (was `.cmvshare`) and the desktop vault export is `.mmv` (was `.cmvault`); the share blob's media type is `application/vnd.mindmapvault.share+json`. The `cmv`/`cryptmind` prefixes were left over from the project's former name, CryptMind Vault. Only names users see changed: the stored crypto format identifiers (`cryptmind-share-v1`, `cryptmind-attachment-v1`) and the `cryptmind_role` marker are unchanged, because existing shares and attachments carry them and the backend matches on `cryptmind_role` to keep preview thumbnails out of user-facing counts. Existing shares keep working and keep their original media type; only newly created ones use the new one.
- **Revoking a share deletes the encrypted copy** rather than only setting a flag, and a daily sweep clears shares that have passed their expiry. Without this a revoked share's ciphertext would sit in object storage indefinitely, still counted against the owner's storage. An expired share stops being readable immediately; the sweep is what reclaims the bytes.
- **Share links are built from the request host.** A self-hosted server serves the app from its own origin, so the link points wherever the request arrived, honouring `X-Forwarded-Host`/`-Proto` for installs behind a reverse proxy.

## [0.3.31] - 2026-08-31

### Security
- **Updated `h2` to 0.4.19** for RUSTSEC-2026-0258 — a remote peer could make the HTTP/2 stack buffer unbounded empty DATA frames.
- **Raised the admin console's `nanoid` override to 3.3.18** for GHSA-2v37-7h3g-55p8; the previous pin sat one patch below the fix. The app bundle already resolved a patched version.

### Changed
- **Compose binds Postgres and Garage ports to `127.0.0.1`** — Docker's published ports bypass ufw-style host firewalls, so the previous `5432:5432` / `9000:3900` mappings exposed the database and object store to the network on a stock host. Only `8090` is meant to be public. Documented in `docs/DEPLOYMENT.md`, including how to expose presigned URLs through a reverse proxy instead.
- **Compiled-in CORS default trimmed to local origins** — the binary's fallback `CORS_ALLOWED_ORIGINS` no longer includes hosted production domains; it now covers only localhost development and the desktop (tauri) origins. Deployments that need more set the env var, as the compose file already does. An empty list logs a startup warning.
- **Request ID per request** — every HTTP request now gets a UUID injected as a tracing span field and echoed back in the `X-Request-ID` response header, so all log lines for one request can be correlated.
- **Request/response logging at INFO** — `TraceLayer` now logs HTTP method, path, status code, and latency at `INFO` level (was `DEBUG`, so effectively silent in production). The compose default `RUST_LOG` drops from `backend=debug` to `backend=info` accordingly.
- **Database errors no longer log PII** — previously the full PostgreSQL error message was logged, which can include column values from constraint violations (e.g. `DETAIL: Key (username)=(alice) already exists`). Now only the PostgreSQL error code (e.g. `23505`) is logged.
- **JWT errors return a generic client message** — the raw `jsonwebtoken` error string (which can reveal algorithm details) is no longer sent to clients. Clients receive `"invalid or expired token"`; the error kind is logged server-side. This covers both the error type itself and the auth middleware, which was formatting the library error into its own message.
- **Usernames removed from log lines** — registration, login, and account-deletion events no longer log the username. Login and deletion log the opaque user UUID instead.
- **Structured error logging across all variants** — every `AppError` variant now emits a log event at the right severity, carrying an `error_kind` field for log-based filtering.

### Fixed
- **PNG and PDF exports came out empty (background and watermark only)** — `renderSvgToCanvas` serialized the live `<svg class="mm-canvas">` into a `data:` URI, but that element is sized purely by CSS and carries no `width`, `height` or `viewBox` attribute. In a standalone SVG image none of that CSS applies, so the image had no intrinsic size and rasterized at the SVG default of 300×150; a centred mind map sits outside that box and was cropped away entirely. The clone is now stamped with the measured viewport size (plus a matching `viewBox` when absent) before serialization.
- **Export filenames picked up the day of the month as a fake version** — a date fallback version label (`v 6. 8. 2026`) matched an unanchored `/v\s*(\d+)/i` and exported `MyMap` as `MyMap-v6.png`. The match is now anchored to the whole label, so only a genuine sequential label (`v12`) contributes a token. The mobile and page-level filename builders also gained the existing dedupe guard, so a vault titled `guide-v3` at version `v3` no longer exports as `guide-v3-v3`.
- **Markdown import turned flat lists into descending chains** — each sibling list item became a child of the previous one, because the list's base level was read from the top of the parse stack instead of the enclosing heading level.
- **`VITE_BACKEND_URL` in `.env` was ignored** — both `vite.config.ts` files read `process.env`, which Vite does not populate from `.env` files. They now use `loadEnv`, so the dev proxy can target a non-local backend without code changes.
- **Uploads over ~2 MB failed with a bare `413`.** `POST .../attachments/init` accepted the full declared size first, so the plan checks reported the file as allowed and only the upload that followed failed. Two body limits were stacked: axum's 2 MB default, which the upload routes never overrode, and a global 10 MiB `RequestBodyLimitLayer` that silently clipped anything set above it. The vault and attachment upload routes now carry an explicit limit derived from the largest per-plan attachment cap, and the global ceiling clears it.

## [0.3.30] - 2026-06-07

### Added

#### Evidence Board
- **Evidence board canvas** — new vault type for free-form evidence/investigation boards. Cards, images, and connectors can be placed freely on a zoomable/pannable infinite canvas. Boards are end-to-end encrypted with the same hybrid KEM + AES-256-GCM pipeline as mind maps.
  - `src/board/BoardTypes.ts` — data model: `BoardTextCard`, `BoardImageCard`, `BoardConnector`, `BoardData`.
  - `src/board/BoardEngine.ts` — pure manipulation helpers (add, move, delete cards and connectors).
  - `src/components/BoardEditor.tsx` + `BoardEditor.css` — full board editor component with drag-to-move cards, draw connectors, resize, zoom/pan, and per-card color theming.
  - `src/pages/BoardPage.tsx` — page that loads, decrypts, edits, and saves boards using the existing `hybridDecap/Encap` flow. Includes version label, save status, attachment support, and back-navigation.
  - `src/app-core/AppRoot.tsx` — `/boards/:id` route added alongside `/vaults/:id`.
  - `src/crypto/vault.ts` — `encryptBoard` / `decryptBoard` helpers (AES-256-GCM via the same DEK pipeline as `encryptTree` / `decryptTree`).
- **Create board from lobby** — the Vaults page "Create" button now opens a dropdown with **New Mind Map** and **New Evidence Board** options. Boards are tagged with the internal `__board__` label that is filtered from all UI display.
- **Board routing in vault list** — vault cards and table rows detect the `__board__` label and navigate to `/boards/:id` instead of `/vaults/:id`. The `__board__` label is stripped from visible label chips.

#### Voice Recording
- **Voice recording attachment** — users can record audio directly on the mobile canvas and attach the encrypted recording to a node.
  - **Record button in mobile action bar** — mic icon button added between Delete and Fit; disabled on root node.
  - **Record Audio option in file upload sheet** — fourth option in the mobile attach-files bottom sheet opens the recording UI instead of a file picker.
  - **Recording bottom sheet** — three-state UI: *Idle* (pulsing mic button, "Tap to start recording"), *Recording* (MM:SS timer, pulsing stop button), *Recorded* (`<audio>` playback preview, filename input, Save & Upload / Re-record / Discard actions).
  - Uses `MediaRecorder` API with `audio/webm;codecs=opus` → `audio/webm` → platform default codec fallback chain.
  - On save, recording is wrapped in a `File` object and routed through the existing `attachFilesToSelectedNode` flow so it is encrypted before upload.
  - Blob URL memory managed via `useMemo` + `useEffect` cleanup (`URL.revokeObjectURL`); recording timer cleaned up on unmount.

#### PWA Offline Sync
- **`src/storage/idb.ts`** — `MmvIdb` class; IndexedDB database `mmv-offline-v1` with four object stores:
  - `vault_list` — cached vault list (single record, keyed `'list'`).
  - `vault_meta` — per-vault `MindMapDetail` metadata.
  - `vault_blobs` — encrypted blob bytes with `version_id` for conflict detection.
  - `sync_queue` — pending server operations (autoIncrement key); each entry records op type, vault ID, payload, `base_version_id`, timestamp, and attempt count.
- **`src/storage/offline.ts`** — `OfflineStorageAdapter implements StorageAdapter`:
  - **Read-through cache** — every `getVault`, `downloadBlob`, and `listVaults` call while online writes the result to IDB so the data is available offline.
  - **Write-through (online)** — `updateVault` / `uploadBlob` / `updateMeta` write to the server; `uploadBlob` additionally captures the new `minio_version_id` from a post-upload `getVault` call and stores it alongside the cached blob.
  - **Write-local (offline)** — the same calls cache to IDB and enqueue to `sync_queue`. The blob is persisted to `vault_blobs` **before** enqueue, so the user's work is never lost even if the sync queue flush fails.
  - **`drainSyncQueue()`** — processes ops in insertion order; before uploading a blob checks the server's current `minio_version_id` against the stored `base_version_id`. Emits `conflict` status if they diverge. Failed ops increment an attempt counter and are dropped after 3 failures.
  - **`resolveConflict(vaultId, 'local' | 'server')`** — "keep mine" force-uploads the cached blob overwriting the server; "use server" removes all pending ops for the vault from the queue.
  - Observable `SyncStatus` (`state: 'idle' | 'syncing' | 'conflict' | 'error'`, `pendingCount`, `lastSyncedAt`, `conflictVaultId`) via `onStatusChange()` subscribe/unsubscribe pattern.
- **`src/storage/index.ts`** — `getOfflineStorage()` singleton factory; `isPwa()` detection helper (`display-mode: standalone` media query + iOS `navigator.standalone`).
- **`src/components/OfflineBanner.tsx`** — contextual banner rendered above the editor when using the offline adapter: red dot + "X unsaved changes" when offline; spinner + count while syncing; conflict prompt with "My offline edits" / "Server version" buttons; error + Retry button; transient green "✓ All changes synced" flash on successful drain.
- **`src/pages/EditorPage.tsx`** — storage `useMemo` now selects `OfflineStorageAdapter` when `isPwa()` returns true; two `useEffect`s subscribe to status changes and listen to `window.online` / `window.offline` events to auto-drain the queue on reconnect; 3-second "synced" flash state managed independently of the adapter status.

#### Attachment Improvements
- **Audio attachment playback** — `previewOrOpenAttachment` detects `audio/*` content-type and file extensions (`.webm`, `.m4a`, `.mp3`, `.ogg`, `.wav`, `.aac`, `.flac`, `.opus`). The attachment preview modal renders a centered `<audio controls>` element with a large mic icon for audio files.
- **Audio card icon in notes dialog** — attachment cards with `audio/*` content-type show a red mic SVG icon in the thumbnail area instead of the generic "FILE" text.
- **PDF thumbnail utility** — `src/utils/pdfThumbnail.ts` renders the first page of a PDF to a JPEG data URL using `pdfjs-dist` (lazy-initialised worker).
- **`pruneVersionHistory` utility** — `src/api/mindmaps.ts` adds a fire-and-forget helper that deletes versions older than a configurable limit (default 30), skipping the current latest version; uses `Promise.allSettled` so individual delete failures are non-fatal.

### Changed

#### Mobile Canvas UX
- **Mobile props toolbar restructured** — top row: Notes / Labels / Files; bottom row: Date / Checkbox / Icons. Files button opens the new attach-files bottom sheet (previously absent).
- **Labels as props sub-view** — tapping Labels in the mobile props panel now opens a sub-view inside the same bottom panel (canvas remains visible above) rather than launching a separate `position: fixed` overlay. Sub-view has ← Back and × navigation; library items render one-per-row with full-width tap targets; Add / Save to lib buttons wrap to a second line.
- **Mobile file upload bottom sheet** — PWA-capable attach sheet with three distinct file input paths (Camera with `capture="environment"`, Photo Library, Browse Files) plus the new Record Audio option. Each input is a separate hidden `<input type="file">` with the appropriate `accept` and `capture` attributes.
- **Mobile checkbox fix** — checkbox cycle no longer includes a `null` / "Checkbox" label state; only "Unchecked" and "Checked" are shown.

#### Attachment Preview
- **Attachment preview modal fully styled** — the modal was previously unstyled (no CSS), causing it to render in document flow behind the notes modal. Added complete `position: fixed` layout (`z-index: 801`), flex column structure, mobile full-screen override, image / PDF / audio body sections, header + footer with Download and Close buttons.
- **Image thumbnail fix** — `loadAttachmentPreview` guarded on `preview_attachment_id` being truthy, which meant images (which use their own `attachment_id` as the preview source) never loaded a thumbnail. Guard updated to `if (!isImage && !attachment.preview_attachment_id) return`.

### Fixed
- **Backend: S3 get-object 404 now returns `AppError::NotFound`** — `MinioClient::get_object` in `backend/src/db/minio.rs` previously mapped all AWS SDK errors to `AppError::Storage`. The error mapper now inspects the HTTP status (404) and service code (`NoSuchKey`, `NotFound`, `NoSuchVersion`) and returns `AppError::NotFound("board content not found in storage")` for missing objects, enabling correct 404 HTTP responses for board content that has not been uploaded yet.

### Validation
- `pnpm exec tsc --noEmit` in `frontend_app` → clean.

## [0.3.29] - 2026-06-06

### Added
- **Dark / light mode toggle in canvas toolbar** — sun/moon button added to the editor toolbar so users can switch themes without leaving the canvas. State is persisted via `useThemeStore` (zustand/persist).
- **Mobile canvas experience** — when a viewport ≤ 768 px is detected, the full-screen canvas editor switches to a mobile chrome layout:
  - **Mobile top bar** — vault name (truncated), version label, save-status button, and theme toggle replace the desktop toolbar.
  - **Mobile bottom action bar** — five-button dock: Back (lobby), Add (child node), Delete (with confirmation step), Fit (zoom-to-fit all nodes), Props (opens the props sheet). The delete button requires a second tap on a Confirm button to execute, preventing accidental deletions.
  - **Mobile props sheet** — bottom sheet triggered by the Props button; contains: node color swatches (9 presets), Notes / Date / Labels action buttons, progress pill presets (✕ / 0% / 25% / 50% / 75% / 100%), Checkbox toggle, and an Icons button that opens the icon picker as a full-width bottom sheet.
  - **Mobile labels dialog** — the tags/labels dialog renders as a `position: fixed` bottom sheet with rounded top corners and larger touch targets instead of the desktop's small absolute popup.
  - **Mobile icon picker** — `MindMapIconPicker` overridden via CSS to render as a `position: fixed` bottom sheet (max 72 vh) when accessed from the mobile props sheet.
- **Pinch-to-zoom on touch canvas** — two-finger pinch gesture scales the canvas zoom (0.2 × – 4 ×) proportionally to the distance ratio between touchstart and touchmove. Single-finger pan is unaffected.
- **Responsive toolbar** — desktop toolbar restructured into a single flex row: vault name and version always visible in a left nav section; action buttons fill remaining space and wrap to a second row when the window is too narrow. The second-row separator appears only when wrapping occurs (`box-shadow: inset 0 1px 0`).
- **Close button on Labels dialog** — the labels / tags dialog now has an × button in the title bar, matching the existing Date Planning dialog pattern.
- **Lobby search** — instant search bar on the Vaults page filters the displayed vault list by name, vault note, and labels. Searches only metadata already loaded in the lobby; never reads vault contents. Shows a result count badge when filtering is active and a "Clear search" shortcut when no results are found.
- **Table / list view** — new compact table layout for the Vaults page, toggled by a grid/list icon pair next to the search bar. Each row shows a thumbnail, vault name with labels and note excerpt, last-updated date, node count, and version count. All row actions (open, rename, history, delete) available inline. Implemented as a memoised `VaultTableRow` component; view preference is session-local.
- **Clickable vault preview (card view)** — the preview image in card view is now a clickable button that navigates directly into the vault.

### Changed
- **Wheel zoom uses non-passive native listener** — `onWheel` React prop removed from the SVG canvas element. A `useEffect` now attaches a native `wheel` listener with `{ passive: false }` so `e.preventDefault()` works correctly for Ctrl+wheel zoom, eliminating the browser console warning "Unable to preventDefault inside passive event listener".
- **Appearance (ThemePanel) button hidden on mobile** — the settings cog is not shown in the mobile top bar; only save status and theme toggle are exposed.
- **Vault card re-render fix** — eliminated a cascade where editing any single vault's settings caused every vault card to re-render. Fixed by deriving a stable `mapMetaKey` and reading the maps array via a `useRef` (latest-ref pattern) inside effects.
- **Vault preview panel cleanup** — removed nested frame/shell divs that surrounded the preview screenshot in card view.
- **Table view tooltip fix** — the label/note hover tooltip now renders via a React portal at `document.body` with `position: fixed`, ensuring it always appears above the search bar.

### Fixed
- **Passive event listener violation** — `e.preventDefault()` on wheel events inside a React synthetic handler triggered repeated browser warnings. Resolved by switching to a native event listener with `{ passive: false }`.
- **Attached-file count double-counting** — `attachment_count` and `attachment_bytes` were counting each file twice (primary + auto-generated preview thumbnail). Both `load_map_attachment_storage` in `mindmaps_sql.rs` and the inline loop in `auth_sql.rs` now filter out `cryptmind_role: "preview"` records from user-facing counts.

### Validation
- `pnpm exec tsc --noEmit` in `frontend_app` → clean.
- `cargo check` in `backend` → clean.

## [0.3.28] - 2026-06-05

### Added
- **FreeMind / FreePlane import** — new `freemindImport.ts` utility parses both FreeMind (`.mm`, `version="1.0.1"`) and FreePlane (`.mm`, `version="freeplane 1.x"`) XML. Format is auto-detected from the `<map version>` attribute. Handles FreePlane nodes where the `TEXT` attribute contains a raw HTML document string — prefers `<richcontent TYPE="NODE">` content, falls back to `stripHtml()`. Maps `COLOR`, `BACKGROUND_COLOR`, `FOLDED`, `POSITION`, `LINK`, and `<richcontent TYPE="NOTE">` to the internal node model.
- **FreeMind export** — new `freemindExport.ts` exports the active mind map as a FreeMind-compatible `.mm` file.
- **FreePlane export** — new `freeplaneExport.ts` exports the active mind map as a FreePlane-compatible `.mm` file, including `ID="ID_<timestamp><counter>"` attributes required by FreePlane.
- **WiseMapping import** — new `wisemappingImport.ts` parses WiseMapping `.wxml` files. Resolves root via `topic[central="true"]` or first `<topic>` child. Maps `text`, `bgColor`, `position`, `<note>` (CDATA), `<link url>`, and child `order`.
- **WiseMapping export** — new `wisemappingExport.ts` exports the active mind map as a WiseMapping-compatible `.wxml` file with `<note><![CDATA[...]]></note>` and `<link url="..."/>`.
- **XMind import** — new `xmindImport.ts` reads `.xmind` files (ZIP archives). Supports XMind Zen / 2020+ (`content.json`) and XMind 8 / legacy (`content.xml`). Maps `title`, `notes.plain`, `href`, and `style.properties['background-color']` to the internal node model. Requires `fflate` for ZIP parsing.
- **XMind export** — new `xmindExport.ts` writes a `.xmind` ZIP archive in the XMind Zen JSON format with `content.json` and `META-INF/manifest.xml`. Requires `fflate` for ZIP creation.
- **WSL dev build script** — `scripts/dev-build.sh` automates container rebuilds in WSL dev environments. Builds the frontend, hot-swaps the server container via `docker compose`, and creates a dedicated `mmvdev` Postgres user/database on first run. Supports `--down` and `--no-cache` flags.

### Changed
- **Unified import dropdown (Vaults page)** — replaced separate import buttons with a single "Import ▾" dropdown in `VaultsPage.tsx`. Dropdown options: Markdown (.md), FreeMind (.mm), FreePlane (.mm), WiseMapping (.wxml). FreeMind and FreePlane share one file picker; the parser auto-detects the format. Includes a click-outside handler to close the menu.
- **Export menu additions (Editor)** — added FreeMind (.mm), FreePlane (.mm), WiseMapping (.wxml), and XMind (.xmind) entries to the editor export context menu via new optional props `onExportFreemind`, `onExportFreeplane`, `onExportWisemapping`, `onExportXmind` on `MindMapEditor`.
- **Markdown import — Obsidian mind map plugin compatibility** — `markdownImport.ts` updated to correctly handle the syntax used by Obsidian Mind Map (lynchjames), Markmap for Obsidian, and Mindmap NextGen:
  - Task-list items `- [ ] text` / `- [x] text` now set `node.checked`.
  - Obsidian highlight syntax `==text==` is stripped to plain text.
  - Images `![alt](url)` are replaced by their alt text.
  - Obsidian tags (`#tag`) are stripped from node labels.
  - HTML comment lines (`<!-- markmap: {...} -->` etc.) are skipped entirely.
  - Obsidian callouts `> [!type] Title` have the `[!type]` marker stripped; the title text is still appended to notes.
  - Tab indentation in nested lists is treated as 4 spaces (matches Obsidian and VSCode defaults).

### Fixed
- **Vault preview crash on collapsed nodes** — `walkConnectors` in `vaultPreview.ts` crashed with `TypeError: Cannot read properties of undefined (reading 'x')` when saving a vault that contained nodes with `FOLDED="true"` (e.g. imported from FreePlane). Root cause: `layoutTree` excludes collapsed children from its output map, but `walkConnectors` iterated them anyway. Fix: added `if (!parentLayout) return` and `if (!childLayout) continue` guards. Saves for vaults with collapsed nodes now complete successfully (green diskette indicator).

### Validation
- `pnpm --dir frontend_app build` → passed (after `pnpm --dir frontend_app install` to pull `fflate`).
- FreePlane files with `FOLDED="true"` nodes save without console errors.
- Markdown files exported from Obsidian with task lists, highlights, and callouts import cleanly.

## [0.3.27] - 2026-05-26

### Changed
- **Connector key canonicalization (Server frontend)** — Updated connector typing in `frontend_app/src/app-core/connectors/types.ts` to enforce canonical capability keys for feature and billing checks.
- **Connector capability defaults** — Updated `frontend_app/src/platform/bootstrap.ts` to use explicit capability handling and deterministic unsupported-feature behavior (`false` instead of permissive/implicit behavior).
- **Contributor policy alignment** — Added canonical connector capability-key naming guidance to `.github/copilot-instructions.md` for cross-repo consistency.
- **Release versioning** — Bumped release version from `0.3.26` to `0.3.27` across `backend`, `frontend_app`, and desktop Tauri metadata.

### Validation
- `pnpm --dir frontend_app build` → passed.

## [0.3.26] - 2026-05-24

### Added
- **PWA Addon (Server UI)** — Added installable PWA support to the self-hosted `frontend_app`, including service worker registration, web app manifest generation, and install prompts for browser users.
- **Login Install Prompt UX** — Added a centered floating install panel on the login screen with explicit `Install app` and `Dismiss` actions and explanatory copy about PWA behavior.

### Changed
- **CI Policy** — Removed the server-repo offline parity workflow and clarified that offline parity checks are only required in the FOSS repo or for explicit shared offline-capability changes.
- **Security Procedure** — Documented the GitHub Actions security gate as the committed-secrets scan in `.github/workflows/security-guard.yml` and called out stable action pinning expectations in the Copilot instructions.
- **Hosted Runtime Reliability** — Hardened the hosted server routes so browser deep links (`/login`, `/register`) resolve through the SPA fallback instead of returning 404, and so storage/version listing endpoints degrade gracefully when Garage cannot provide object-version metadata.
- **Object Upload Compatibility** — Accepted opaque S3/Garage version IDs returned from uploads instead of requiring UUID-shaped IDs, which fixes hosted uploads against the current Garage backend.
- **Release Versioning** — Bumped release version from `0.3.24` to `0.3.26` across `backend`, `frontend_app`, and desktop Tauri metadata so build/version labels and release artifacts stay aligned.
- **PWA Install Prompt Behavior** — Login install prompt now appears once as a single floating panel; dismissing or declining the prompt hides it immediately and persists dismissal via local storage.
- **Brand Asset Consistency** — Synced server `frontend_app` favicon assets to the same canonical files used by `mindmapvault-www` (including `.ico` and `.png`) and updated login icon references accordingly.
- **Dev Experience** — Disabled PWA service worker generation in Vite dev mode to remove noisy Workbox glob warnings from `dev-dist` while preserving production PWA generation.

### Validation
- `cargo check --manifest-path backend/Cargo.toml` in native WSL workspace → clean.
- `cargo test --manifest-path backend/Cargo.toml db::minio::tests -- --nocapture` in native WSL workspace → passed.
- `pnpm run build` in `frontend_app` → passed.
- `docker build -f backend/Dockerfile -t mindmapvault-server:local .` → passed.
- `node tests/performance/load-test.mjs --base-url http://127.0.0.1:8090 --users 200 --concurrency 200 --cleanup` → passed.
- `wsl.exe -d Ubuntu bash -lc 'cd /mnt/c/Users/korne/vscode/mindmapvault-server && docker build -f backend/Dockerfile -t mindmapvault-server:local .'` → passed.
- `wsl.exe -d Ubuntu bash -lc 'cd /mnt/c/Users/korne/vscode/mindmapvault-server && docker compose up -d --force-recreate server && docker compose ps'` → passed.
- `pnpm build` in `frontend_app` → passed with generated PWA assets (`dist/manifest.webmanifest`, `dist/sw.js`).

## [0.3.25] - 2026-05-03

### Added
- **Security / Feature** — Server-mode password change (key rotation) via `POST /api/auth/rotate-credentials`.
  - Backend (`auth_sql.rs`): new authenticated route that re-verifies the current password (even over a live JWT session), enforces complete vault coverage, and executes all credential and vault-title updates in a single PostgreSQL transaction. Partial rotation is impossible — either every change commits or nothing changes.
  - Backend (`postgres.rs`): `rotate_user_credentials` implementation uses explicit `BEGIN`/`COMMIT`/`ROLLBACK` since `Arc<Client>` does not expose `client.transaction()`. Raw auth token is Argon2id-hashed server-side before the transaction; it never rests on disk.
  - Backend (`models/user.rs`): `KeyBundleResponse` now includes `argon2_salt` and `argon2_params` so the client can re-derive the master key for rotation without a second unauthenticated salt request. `RotateCredentialsRequest` and `RotateVaultApiEntry` request types added.
  - Backend route guards: server rejects bundles where `new_key_version != current + 1` (prevents replay) and rejects bundles missing any vault owned by the user (prevents unreadable vault titles after rotation).
  - `frontend_app/src/crypto/keyRotation.ts`: `buildPasswordRotationBundle` now also returns `currentAuthToken` and `newAuthToken` (HKDF-derived hex strings) for use by the server-mode caller.
  - `frontend_app/src/api/auth.ts`: `getKeyBundle()` and `rotateCredentials()` API methods added.
  - `frontend_app/src/pages/ChangePasswordPage.tsx`: server-mode branch added. Fetches key bundle + full vault list from the API, builds the rotation bundle entirely client-side, then calls `rotateCredentials`. On success, updates session with new master key and fresh JWT tokens. Vault blobs in object storage are never touched — they are KEM-encrypted to the keypair which is unchanged during rotation; all historical versions remain decryptable.
  - `frontend_app/src/pages/VaultsPage.tsx`: "Change password" button is now visible in both local and server modes.

### Changed
- **Editor UX Parity** — Verified server-mode `frontend_app` retains full node icon support parity with FOSS editor updates (`I` shortcut, toolbar/context icon picker access, and inline node icon rendering) so both products stay behaviorally aligned.

### Validation
- `pnpm exec tsc --noEmit` in `frontend_app` → clean.
- `node scripts/check_frontend_offline_parity.mjs` in repo root → passed.
- `node scripts/check_no_committed_secrets.mjs` in repo root → passed.

## [0.3.24] - 2026-05-03

### Changed
- **Local-Mode Auth Correctness** — Updated `frontend_app/src/store/auth.ts` so local unlocked sessions are treated as authenticated via in-memory session keys, even without server tokens.
- **Local Privacy Hardening** — Local-mode color preference now avoids plaintext persistence in desktop index metadata; local UI color state is handled client-side while index writes scrub plaintext color.
- **Local Cryptography Hardening** — Increased local/generated Argon2 salt size to 32 bytes in local unlock and rotation/share generation paths.
- **Desktop Index Reliability** — Added process-level mutex locking around local `index.json` read-modify-write command paths in `desktop/src-tauri/src/local_store.rs` to prevent concurrent lost updates.
- **Desktop Integrity Checks** — Added HMAC-SHA256 entry MAC stamping and local integrity verification command support in `desktop/src-tauri/src/local_store.rs`.

### Validation
- `pnpm exec tsc --noEmit` in `frontend_app` → clean.
- `cargo check` in `desktop/src-tauri` → clean.

## [0.3.23] - 2026-05-07

### Added
- **Security / Feature** — Local password change (key rotation) for desktop local mode, mirrored from FOSS. Users can now change their unlock password from the Vaults page via the new "Change password" button (visible only in `isLocalMode`). Rotation verifies current password, re-derives master key from a fresh salt, re-wraps private keys, and re-encrypts all vault titles and notes. Vault blobs are not touched.
- **Reliability** — Crash-safe two-phase rotation commit in `desktop/src-tauri/src/local_store.rs` with `recover_interrupted_rotation()` called from `migrate_if_needed()` on every startup.
- `frontend_app/src/crypto/keyRotation.ts` — same crypto module as FOSS. No server contact required for local-mode rotation.
- `frontend_app/src/pages/ChangePasswordPage.tsx` — same page as FOSS with progress states and per-field validation.
- `apply_local_password_rotation` Tauri command registered in `desktop/src-tauri/src/lib.rs`.
- Route `/change-password` added to `frontend_app/src/App.tsx` (desktop-only guard).

## [0.3.22] - 2026-05-04

### Changed
- **Security** — Added `deriveAttachmentWrapKey` to `frontend_app/src/crypto/kdf.ts`. New function derives a domain-separated 32-byte AES-GCM key via `HKDF-SHA256(master_key, info="crypt-mind-attachment-wrap-v1")`. New attachment encryptions (`encryptAttachmentForOwner`) now use this key and record `key_wrap: 'hkdf-attachment-v1'` in their metadata, ending the dual-role use of raw master key bytes for both HKDF IKM and direct AES-GCM encryption.
- **Security** — `decryptAttachmentForOwner` branches on `encryptionMeta.key_wrap`: records tagged `'hkdf-attachment-v1'` use `deriveAttachmentWrapKey`; older records tagged `'master-aes-256-gcm'` fall back to `deriveMasterAesKey` for backward compatibility. Existing encrypted attachments are unaffected.
- **Security** — `deriveShareKey` default `parallelism` raised from `1` to `4` to match `DEFAULT_ARGON2_PARAMS` (`p_cost: 4`). Share bundles store their Argon2id parameters in `encryptionMeta`, so existing share bundles decrypt using their stored value and are unaffected.
- `deriveMasterAesKey` comment updated to explicitly mark it as backward-compat-only for older attachment records and for Register/Login/Unlock private-key wrapping (migration of the latter is a documented follow-up).

### Validation
- TypeScript type-check (`tsc --noEmit`) in `frontend_app` - 2026-05-03

### Fixed
- **Reliability** — Eliminated a crash-window data-loss bug in `write_bytes_atomic` (`desktop/src-tauri/src/local_store.rs`). The previous implementation deleted the target file before renaming the temp file into place; a crash or power loss in that gap permanently destroyed the data. The fix removes the explicit `remove_file` entirely. `std::fs::rename` calls `rename(2)` on POSIX (atomic replace) and `MoveFileExW` with `MOVEFILE_REPLACE_EXISTING` on Windows — both replace the destination in a single step without a separate delete. A temp-file cleanup on rename error is now also handled explicitly.

### Validation
- `cargo check` in `desktop/src-tauri`

## [0.3.20] - 2026-05-03

### Changed
- **Security** — Added `validate_username` in `desktop/src-tauri/src/local_store.rs` to reject usernames containing path-separator characters (`/`, `\`, `..`, null byte). Previously a crafted username could escape the intended per-user storage directory (path traversal). The fix validates the username in both `local_dir` and `profile_path_for` and returns `LocalStoreError::InvalidUsername` on rejection.
- **Security** — Replaced `"csp": null` with an explicit Content Security Policy in `desktop/src-tauri/tauri.conf.json`. The policy restricts scripts to `'self'`, blocks inline script injection, and limits `connect-src` to Tauri IPC and the configured backend origin. This prevents a malicious vault file from executing injected JavaScript inside the WebView with access to all Tauri invoke commands.

### Validation
- `cargo check` in `desktop/src-tauri`

## [0.3.19] - prior
```
This is the description of what the code block changes:
<changeDescription>
State the verified current test count without an unverifiable baseline.
</changeDescription>

This is the code block that represents the suggested code change:
```markdown
- Frontend unit tests now stand at 209, including the new round-trip and compatibility suites.
```
<userPrompt>
Provide the fully rewritten file, incorporating the suggested code change. You must produce the complete file.
</userPrompt>
