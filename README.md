# MikannTools — VS Code Extensions

Batch of utility extensions for VS Code.

## Extensions

| Extension | Description |
|---|---|
| UUID Generator | Insert UUID v4 at cursor |
| Base64 Toggle | Encode/decode selected text |
| JSON Sorter | Sort JSON keys alphabetically |
| Lorem Ipsum | Insert placeholder text |
| Timestamp Insert | Insert timestamps (ISO/Unix/UTC) |
| Case Converter | camelCase, snake_case, kebab-case |
| Hash Generator | MD5, SHA-1, SHA-256, SHA-512 |
| Duplicate Finder | Find & remove duplicate lines |
| Color Info | HEX/RGB/HSL color converter |
| Line Stats | Line/word/char count in status bar |

## Auto-Publishing

Push to `main` → GitHub Actions → auto-publish to VS Code Marketplace.

Requires `VSCE_PAT` secret (Personal Access Token from https://dev.azure.com).

## Setup (one time)

1. Create Azure DevOps account at https://dev.azure.com
2. Create a Personal Access Token (PAT) with Marketplace manage scope
3. Create publisher "mikanntools" at https://marketplace.visualstudio.com/manage
4. Add `VSCE_PAT` as a repository secret in GitHub Settings > Secrets

After that, every push auto-publishes all extensions.
