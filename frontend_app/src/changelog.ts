/**
 * Single source of truth for the in-app changelog / "What's New".
 *
 * Changelog hygiene (keep these in sync on every release):
 *   1. Bump `version` in package.json.
 *   2. Set `APP_VERSION` below to the same value.
 *   3. Prepend a new entry to CHANGELOG with that version + today's date.
 *   4. Use the categories: 'feature' | 'improvement' | 'fix'. Keep lines short
 *      and user-facing (what changed for the user, not the implementation).
 *
 * The newest version must be the first array element, and `APP_VERSION` must
 * equal `CHANGELOG[0].version`.
 *
 * This is the operator-facing summary, not the whole of CHANGELOG.md — that
 * file carries the deployment detail (migrations, secrets to rotate, renamed
 * columns) which belongs in release notes rather than in a dialog.
 */

export const APP_VERSION = '0.6.11';

/**
 * localStorage key recording the last version whose "What's New" the user saw.
 * Reserved so the popup can track APP_VERSION without hardcoding it twice;
 * nothing opens the tab automatically yet.
 */
export const WHATS_NEW_SEEN_KEY = 'mindmapvault-whats-new-seen';

export type ChangeKind = 'feature' | 'improvement' | 'fix';

export interface ChangeItem {
  kind: ChangeKind;
  title: string;
  desc?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string; // ISO yyyy-mm-dd
  highlights?: string;
  items: ChangeItem[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '0.6.11',
    date: '2026-12-06',
    highlights: 'Security updates to the app\'s libraries.',
    items: [
      {
        kind: 'fix',
        title: 'Security updates',
        desc: 'The app\'s libraries are updated, closing known vulnerabilities in them. Nothing changes in how the app works.',
      },
    ],
  },
  {
    version: '0.6.10',
    date: '2026-12-06',
    highlights: 'Security updates to the server\'s libraries.',
    items: [
      {
        kind: 'fix',
        title: 'Security updates',
        desc: 'The server\'s libraries are updated, closing known vulnerabilities in them. Nothing changes in how the app works.',
      },
    ],
  },
  {
    version: '0.6.9',
    date: '2026-11-22',
    highlights: 'Saving no longer fails with "attachment not found".',
    items: [
      {
        kind: 'fix',
        title: 'Saving failed with "attachment not found"',
        desc: "If the map's previous thumbnail had already been removed, for example from another tab, every save showed this error, although the map itself had been saved. Cleaning up old thumbnails can no longer fail a save, and the ones left behind are removed on the next save.",
      },
    ],
  },
  {
    version: '0.6.8',
    date: '2026-11-08',
    highlights: 'Decrypted previews and vault labels no longer stay on disk.',
    items: [
      {
        kind: 'fix',
        title: 'Vault previews stayed on disk',
        desc: 'The thumbnails in the vault list are drawn from the decrypted map and were cached in the browser\'s storage in plain text, which survived lock and logout. They now live in memory only; in local mode each vault keeps an encrypted preview file beside it so the list still shows thumbnails after a restart.',
      },
      {
        kind: 'fix',
        title: 'Vault colours and labels in local mode are encrypted at rest',
        desc: 'The colour and labels of each local vault, and the label library the editor\'s tags use, are now stored encrypted with the profile\'s key, like titles and notes. Existing ones are carried over on the first unlock.',
      },
    ],
  },
  {
    version: '0.6.7',
    date: '2026-11-05',
    highlights: 'Copy, cut and paste nodes.',
    items: [
      {
        kind: 'feature',
        title: 'Copy, cut and paste nodes',
        desc: '⌘C/Ctrl+C copies the selected branch, ⌘X/Ctrl+X cuts it and ⌘V/Ctrl+V pastes it under the selected node. Also in the right-click menu and the toolbar.',
      },
      {
        kind: 'fix',
        title: 'Links to other apps',
        desc: 'A link such as obsidian://open?vault=… or zotero://… on a node opened as a broken web address. It now opens in the app it belongs to.',
      },
      {
        kind: 'fix',
        title: 'Note popup in light mode',
        desc: 'Hovering a vault in the list showed its note in a dark box with dim text. It is light now, like the rest of the page.',
      },
    ],
  },
  {
    version: '0.6.6',
    date: '2026-11-04',
    highlights: 'Light mode is easier to read.',
    items: [
      {
        kind: 'fix',
        title: 'Readable messages and captions in light mode',
        desc: 'Success, warning and error messages kept their dark-mode colours and were hard to read on white. Dates, descriptions and other secondary text are darker too.',
      },
      {
        kind: 'fix',
        title: 'Switches and ticked tasks in light mode',
        desc: 'The "Always on" switch on the shortcuts card disappeared when off, and a ticked box in a note looked empty. Buttons on the accent colour have white text again.',
      },
    ],
  },
  {
    version: '0.6.5',
    date: '2026-11-02',
    highlights: 'Security updates for the server and the app.',
    items: [
      {
        kind: 'fix',
        title: 'Security updates',
        desc: 'Updated the TLS, AWS storage and HTML-sanitising libraries to versions that fix recently published advisories. Nothing changes in how the app works.',
      },
    ],
  },
  {
    version: '0.6.4',
    date: '2026-11-02',
    highlights: 'Zooming and moving the map on a phone feel natural, nodes can be moved by touch, the vault list is compact on phones, and editing a node puts the cursor after its text.',
    items: [
      {
        kind: 'feature',
        title: 'Move nodes on a touch screen',
        desc: "Now that one finger moves the map, nodes have their own gesture. Hold a node still for a moment until it lifts, then drag it. Drop it on another node to make it a child of that node, or anywhere else to place it there.",
      },
      {
        kind: 'fix',
        title: 'Moving a node no longer selects text',
        desc: 'On iPhone and iPad, holding a node to move it also started the system text selection, which spread blue highlighting across the map while dragging.',
      },
      {
        kind: 'fix',
        title: 'Zoom stays centred',
        desc: 'Pinching on a phone or tablet used to zoom towards the left edge of the map, so what you were looking at slid away. The map now zooms around the point between your fingers and follows them as they move. The zoom buttons and the + and − keys zoom around the middle of the screen, and Ctrl or ⌘ with the scroll wheel zooms around the pointer.',
      },
      {
        kind: 'improvement',
        title: 'A tidier vault list on phones',
        desc: 'Each vault card on a phone is now about a third of the screen. The actions sit behind one ⋯ button, the preview is smaller, and the colour, note, labels and versions fold away under Details, with their own Save button. Phones always show the cards; the table view stays on larger screens.',
      },
      {
        kind: 'improvement',
        title: 'Drag the map from anywhere',
        desc: 'On a phone or tablet, moving the map only worked if your finger started on empty canvas, which a full map may not have. A one-finger drag now moves the map wherever it starts, nodes included; tapping a node still selects it. After a pinch, the finger left on the screen keeps moving the map.',
      },
      {
        kind: 'improvement',
        title: 'Editing a node continues from the end of its text',
        desc: 'Opening a node for editing put the cursor before its text. It now goes after the last word, ready to keep writing.',
      },
    ],
  },
  {
    version: '0.6.3',
    date: '2026-10-07',
    highlights: 'Pictures in three sizes, and hand-placed nodes stay where you put them.',
    items: [
      {
        kind: 'fix',
        title: 'Adding a node no longer moves the ones you placed by hand',
        desc: 'A new child or sibling used to snap the whole branch back to the automatic layout. Hand-placed nodes now stay put, and the new node goes next to its neighbours.',
      },
      {
        kind: 'feature',
        title: 'Pictures on nodes in three sizes',
        desc: 'Right-click a picture and choose Small, Medium or Large. The pixel size of each can be set per map with the “…” next to them. Larger pictures are drawn from the original, so they stay sharp, and the map file does not grow.',
      },
      {
        kind: 'improvement',
        title: 'Pictures no longer weigh down the map',
        desc: 'In the desktop app\'s local mode, the original of every attached file is now kept beside the map instead of inside it, so a map with many photos saves and undoes as quickly as one without. Existing maps are converted the first time you open them; an export still carries everything.',
      },
      {
        kind: 'feature',
        title: 'Interface size',
        desc: 'Settings → Interface → Interface size makes the whole window larger, from 100 to 200 %. Useful on small high-resolution screens.',
      },
      {
        kind: 'fix',
        title: 'Pasting a picture works on Linux',
        desc: 'Ctrl+V with a copied image now puts it on the selected node on Linux too. The Image button tooltip mentions the shortcut.',
      },
      {
        kind: 'fix',
        title: 'Vault previews stay after leaving the editor',
        desc: 'Going back to the vault list from a map left every card without its preview until the next unlock.',
      },
      {
        kind: 'fix',
        title: 'Importing into a local vault works again',
        desc: 'In local mode, importing a file asked the server instead of the local store and failed with “missing Authorization header”.',
      },
    ],
  },
  {
    version: '0.6.2',
    date: '2026-09-28',
    highlights: 'PDFs attached to a board are stored properly again, and typed text stays on its node in Safari.',
    items: [
      {
        kind: 'fix',
        title: 'A PDF attached to a board was saved empty',
        desc: 'The preview looked right, but the stored file held nothing, and the preview then vanished on a later visit. PDFs attached before this release cannot be recovered and need attaching again.',
      },
      {
        kind: 'fix',
        title: 'Typed text jumped away from the node in Safari',
        desc: 'Typing more than a word or two moved the text to the top of the canvas, into a field too narrow to read, and the node looked empty until you pressed Return. The edit field now grows with what you type and stays where the node is.',
      },
    ],
  },
  {
    version: '0.6.1',
    date: '2026-09-15',
    highlights: 'PNG and PDF exports contain the whole map.',
    items: [
      {
        kind: 'fix',
        title: 'PNG and PDF exports showed only part of the map',
        desc: 'An exported image or PDF now contains every node, including the ones scrolled out of view, in the same font as the editor.',
      },
    ],
  },
  {
    version: '0.6.0',
    date: '2026-09-09',
    highlights: 'Sign in with your identity provider, stay signed in on devices you trust, and a sign-in surface that gives away less.',
    items: [
      {
        kind: 'feature',
        title: 'Sign in with an identity provider',
        desc: 'An administrator can add any OpenID Connect provider — Authentik, Keycloak, Entra, Google — under Settings → Single sign-on. Signing in that way proves who you are; you still choose a vault passphrase once, because the server cannot decrypt your vaults and neither can the provider.',
      },
      {
        kind: 'feature',
        title: 'Remember this device',
        desc: 'Tick it on the unlock screen and this browser stops asking for your passphrase. It keeps a copy of your key that only this browser can open — the server stores something it cannot read. Anyone who can use this browser profile can open your vaults, so leave it off on a shared machine.',
      },
      {
        kind: 'improvement',
        title: 'Unlocking no longer counts against the sign-in limit',
        desc: 'Reloading a vault used to spend two of the attempts meant for people signing in from outside, which could lock you out of your own account. It now spends none.',
      },
      {
        kind: 'fix',
        title: 'The sign-in page no longer says which usernames exist',
        desc: 'Asking about an account that does not exist now answers exactly like one that does.',
      },
      {
        kind: 'fix',
        title: 'Behind a reverse proxy, each visitor is counted separately again',
        desc: 'Operators list their proxy’s address ranges under Settings → Trusted proxy ranges. The old switch trusted a header any caller could forge; see DEPLOYMENT.md before upgrading.',
      },
      {
        kind: 'fix',
        title: 'The keyboard shortcuts card reads correctly',
        desc: 'Every shortcut was shown against the wrong action, with the two columns swapped. It also gains an Always on switch and remembers where you drag it.',
      },
    ],
  },
  {
    version: '0.5.3',
    date: '2026-09-07',
    highlights: 'A canvas colour the whole editor follows, the Lean toolbar put back together, and this tab.',
    items: [
      {
        kind: 'feature',
        title: 'This tab',
        desc: 'Settings now has a What\u2019s New page, so a release explains itself without going to the repository.',
      },
      {
        kind: 'feature',
        title: 'Pick your own canvas background',
        desc: 'Settings \u2192 Appearance. The nodes, toolbar and panels take their colour from it too, so the editor stays of a piece \u2014 and a pale background gets dark text whichever mode you are in. "Match theme" puts it back.',
      },
      {
        kind: 'feature',
        title: 'A URL button in the toolbar',
        desc: 'The Insert tab is grouped Content, Links and Files, with the vault link and the web link side by side.',
      },
      {
        kind: 'fix',
        title: 'The Lean toolbar was empty',
        desc: 'Undo, redo, add child, add sibling, delete, notes and search are back in the row, with everything else behind More \u2014 and the settings gear no longer disappears with them.',
      },
      {
        kind: 'fix',
        title: 'Theme and settings vanished at Large density',
        desc: 'Both were rendered only at the smaller densities. They now sit in the top row, whichever ribbon tab is open.',
      },
      {
        kind: 'fix',
        title: 'Checkboxes in a note can be ticked while reading',
        desc: 'They were drawn but did nothing outside the editor. A plain "[x]" on its own line now counts as a checkbox too, not just the list form.',
      },
      {
        kind: 'improvement',
        title: 'Help points at the repository',
        desc: 'Issues for defects, Discussions for questions \u2014 both answered in the open, where the next person with the same problem can find them.',
      },
    ],
  },
  {
    version: '0.5.2',
    date: '2026-09-05',
    highlights: 'A security fix in the guided installer, links between vaults, and four bug fixes.',
    items: [
      {
        kind: 'fix',
        title: 'The installer could leave an instance on published secrets',
        desc: 'Accepting the defaults during install kept placeholder JWT and admin-token values that anyone can read in the public repository. Placeholders now count as absent, and the server refuses to start on one. Check .env.deploy for values starting "replace_with_" and rotate them.',
      },
      {
        kind: 'feature',
        title: 'Link a node to another vault',
        desc: 'Right-click → Link to Vault…, the Link button in the toolbar, or Ctrl+K. The node draws a strip naming the target, and clicking it opens that vault.',
      },
      {
        kind: 'fix',
        title: 'Edits made while a file uploads are no longer discarded',
        desc: 'Six paths rebuilt the map from a copy taken before the upload began, losing anything changed in between.',
      },
      {
        kind: 'fix',
        title: 'An update no longer discards local Compose edits',
        desc: 'A modified docker-compose.yml or garage.toml is backed up to .bak before it is replaced.',
      },
      {
        kind: 'fix',
        title: 'Smaller fixes',
        desc: 'A node with a vault link is no longer 18px too tall; an export with a blank title is no longer named ".md"; one corrupt local label no longer empties the whole vault list.',
      },
      {
        kind: 'improvement',
        title: 'Groundwork',
        desc: 'Node measurement, layout, tree operations, history and drag geometry moved into shared packages, with 136 frontend tests where there were none. No behaviour change intended — the fixes above are the drift this exposed.',
      },
    ],
  },
  {
    version: '0.5.1',
    date: '2026-09-03',
    highlights: 'A reworked toolbar with three densities, and a fix for version history on stores without S3 versioning.',
    items: [
      {
        kind: 'feature',
        title: 'Three interface densities',
        desc: 'Lean strips the chrome back to the canvas, Standard is the familiar layout, and Large captions every button under a Home / Insert / View / Export ribbon. Each preset can be overridden piece by piece.',
      },
      {
        kind: 'feature',
        title: 'Dockable colour and icon trays',
        desc: 'Either tray can sit against any edge of the canvas.',
      },
      {
        kind: 'feature',
        title: 'Two keyboard layouts',
        desc: 'FreeMind or Mac. Mod resolves to the current OS either way, so a Mac user on the FreeMind layout still gets ⌘. Hints can be shown on the buttons themselves.',
      },
      {
        kind: 'fix',
        title: 'Version history was broken on any store without object versioning',
        desc: 'Garage — the store this repo’s own docker-compose.yml ships — accepted a version id on upload and ignored it on download, so loading an older version appeared to do nothing. Every save now writes its own object. Existing vaults are migrated at startup.',
      },
      {
        kind: 'fix',
        title: 'Every version showed 0 B',
        desc: 'Sizes are recorded when a version is written, so the list no longer asks the object store for them.',
      },
      {
        kind: 'fix',
        title: 'Menus could open off-screen',
        desc: 'The export dropdown, node context menu and shortcut panel are measured and moved to fit; a context menu near the bottom opens upward.',
      },
      {
        kind: 'improvement',
        title: 'A storage self-test at startup',
        desc: 'Writes, reads back, compares and deletes a probe object. A store that accepts a write and serves something else is otherwise indistinguishable from a working one until a user loses data.',
      },
    ],
  },
  {
    version: '0.5.0',
    date: '2026-09-02',
    highlights: 'Pictures on the nodes themselves, and two fixes for bugs that could lose work.',
    items: [
      {
        kind: 'feature',
        title: 'Pictures on the nodes',
        desc: 'Add one from the context menu, by dropping an image on a node, with Ctrl+V, or with Alt+K. The thumbnail lives inside the map, so it inherits the vault’s encryption and shows up in previews and shared links with nothing fetched. PNG and PDF exports include them.',
      },
      {
        kind: 'fix',
        title: 'Duplicating a node shared its files with the original',
        desc: 'Both copies pointed at one stored file, so deleting either one’s file silently broke the other. A duplicate now gets its own copy of every file.',
      },
      {
        kind: 'fix',
        title: 'An attachment upload discarded unsaved edits',
        desc: 'Refreshed attachment references were fed back as a document to load, resetting the working tree and its history — including the change being made at that moment.',
      },
      {
        kind: 'improvement',
        title: 'A reveal toggle on the password fields',
        desc: 'This password is the encryption key and nobody can reset it, so checking what was typed is the cheapest guard against locking yourself out.',
      },
    ],
  },
];
