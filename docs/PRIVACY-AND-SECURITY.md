# Privacy and security

## This repository

- Contains no real account, post, comment, fee, brand or credential.
- Demo handles follow the pattern `sample_<specialty>_<number>`. Links to Instagram are disabled, so an invented handle cannot lead to a real person.
- The demo makes no outside requests. The font is bundled.

## The product

- Works with publicly visible Instagram data about professional pages.
- Commenter names are used only to count shared and repeat commenters. They are not sent to the interface.
- Example comments have @mentions removed before they are shown.
- The panel requires login. Sign-in is rate limited, sessions use secure HTTP-only cookies, and changes are protected against CSRF.
- Snapshots and configuration are stored outside the web root.
- Database access uses a read-only session for analysis. Logs leave out connection details, and the monitoring view masks anything that looks like a token.

Anyone operating the product is responsible for complying with platform terms and local data-protection law.
