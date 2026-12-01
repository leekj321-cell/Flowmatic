"""Compatibility entry point for the current Flowmatic homepage release QA.

The owner's 2026-12-01 instruction replaces the previous mandatory long scroll
and Imagination messaging. Proof integrity, locales, interactions, and delivery
checks live in product_home_qa; existing callers retain this entry point.
"""
from product_home_qa import main

if __name__ == "__main__":
    raise SystemExit(main())
