## 18. Add size presets as a starting point (`size-presets`)

People could start from a size, such as small, medium or large, and then change it to their own measurements, instead of entering everything from nothing.

**Blocked by:** § 9
A preset is a ready-made measurement set.

- [ ] Choose the source of the sizes. FreeSewing's `@freesewing/models` package has a series of adult sizes under the MIT license, but its numbers aren't clothing sizes: its 36 is between a European 40 and 42 by the chest
- [ ] Name the sizes so that people recognize their own, with the measurements shown
- [ ] Choose the sizes with the user
- [ ] A user can start a measurement set from a preset, and change it

**Verified by:** a set started from a preset can be changed and applied, and the preset itself stays the same.
