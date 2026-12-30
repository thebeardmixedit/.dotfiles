#!/usr/bin/env bash

if [[ -x /opt/homebrew/bin/brew ]]; then
    eval "$(/opt/homebrew/bin/brew shellenv)"
fi

if [[ -r "$HOME/.bashrc" ]]; then
    source "$HOME/.bashrc"
fi

# Added by LM Studio CLI (lms)
export PATH="$PATH:/Users/thebeard/.lmstudio/bin"
# End of LM Studio CLI section

