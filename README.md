# Clause 🎄

A Christmas theme for the Claude Code terminal.

![Clause running in a terminal: a red-bordered banner with an ASCII Christmas tree, "Clause Code" and a countdown, festive prompt text and fairy lights in the status line](docs/screenshot.png)

- A welcome banner with a twinkly ASCII tree and a countdown to Christmas
- Festive spinner words: _Untangling fairy lights…_, _Baking mince pies…_
- Turn summaries such as _Mulled for 12s_
- Seasonal suggestions in the empty prompt box
- Fairy lights and a "sleeps till Christmas" countdown in the status line (kept alongside your own status line command, if you have one)

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install clause --marketplace odlp/clause
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```
claude plugin install clause --marketplace odlp/clause
```

### Only when you ask for it

To keep plain `claude` plain and make Christmas opt-in, clone the repository instead and add an alias:

```sh
git clone https://github.com/odlp/clause ~/dev/clause
alias clause="claude --plugin-dir ~/dev/clause"
```

## December 26th?

Uninstall the plugin and remove its marketplace from a shell:

```sh
claude plugin uninstall clause
claude plugin marketplace remove clause
```

Or, at the prompt of a Claude Code terminal session:

```
/plugin uninstall clause
/plugin marketplace remove clause
```

If you used the alias instead, delete the `alias clause=…` line from your shell config, and the clone:

```sh
rm -rf ~/dev/clause
```
