## [3.0.2](https://github.com/CoCreateJS/postgresql/compare/v3.0.1...v3.0.2) (2026-12-10)


### Bug Fixes

* update CoCreate dependency ranges ([d99531c](https://github.com/CoCreateJS/postgresql/commit/d99531c33cb72b4815f29a734cb0370c4f6905fb))

## [3.0.1](https://github.com/CoCreateJS/postgresql/compare/v3.0.0...v3.0.1) (2026-12-10)


### Bug Fixes

* update dependencies and release automation ([cca00ee](https://github.com/CoCreateJS/postgresql/commit/cca00ee2b020989deb382d991e7dd073cb62b159))

# [3.0.0](https://github.com/CoCreateJS/postgresql/compare/v2.0.2...v3.0.0) (2026-12-04)


* feat!: use camelCase identity fields ([7710a63](https://github.com/CoCreateJS/postgresql/commit/7710a63fa166eb4a705016fac2063631003c9d0f))


### Bug Fixes

* standardize execute database payloads ([e676b43](https://github.com/CoCreateJS/postgresql/commit/e676b4332d7d4089004c9adea835f09510d11b4f))
* update server dependencies and database behavior ([d529971](https://github.com/CoCreateJS/postgresql/commit/d529971f345985c8f61a30cddda35739c6a8d201))


### BREAKING CHANGES

* Replace organization_id and user_id contracts with organizationId and userId.

## [2.0.2](https://github.com/CoCreateJS/postgresql/compare/v2.0.1...v2.0.2) (2026-11-07)


### Bug Fixes

* bump CoCreate dependency versions ([bf376c2](https://github.com/CoCreateJS/postgresql/commit/bf376c294bf6988127ffa3908652f970f40ed38d))

## [2.0.1](https://github.com/CoCreateJS/postgresql/compare/v2.0.0...v2.0.1) (2026-11-05)


### Bug Fixes

* upgrade CoCreate dependencies to v2 ([04fcdb9](https://github.com/CoCreateJS/postgresql/commit/04fcdb953a9b2ca6e1369688642e2b3ddaa58242))

# [2.0.0](https://github.com/CoCreateJS/postgresql/compare/v1.2.1...v2.0.0) (2026-11-02)


### Bug Fixes

* add Deno specific entries to .gitignore ([c1bedd9](https://github.com/CoCreateJS/postgresql/commit/c1bedd92b8e417c310c3a7e885d55effd13788e7))
* bump [@cocreate](https://github.com/cocreate) dependencies ([2925ea6](https://github.com/CoCreateJS/postgresql/commit/2925ea6cba8bcdba387c9d18af4bee88302c061e))
* bump versions ([b161e5f](https://github.com/CoCreateJS/postgresql/commit/b161e5f14cd0dc01844307cf48df5b53834d3b8d))
* bump versions ([ea97296](https://github.com/CoCreateJS/postgresql/commit/ea972963a672b6036e3c35aad1598bf7ad8f42d4))
* bumped dependencies ([cfcb29d](https://github.com/CoCreateJS/postgresql/commit/cfcb29d4cf980c4f291eed0ab210097ddba1148e))
* remove trailing slash from node_modules entry in .gitignore ([01ef676](https://github.com/CoCreateJS/postgresql/commit/01ef676341b90dedb263bc59f1ee4ab7469914bd))
* remove unused error handling and worker thread logic from index.js ([4a46135](https://github.com/CoCreateJS/postgresql/commit/4a46135c5ed9725f04c5add8f398730fe88d1a18))
* replace legacy $filter field with filter ([579048c](https://github.com/CoCreateJS/postgresql/commit/579048c6dabfcd2d7c1bdafdfca9e14b747b1c3f))
* update exports path for dist in package.json ([a4228b1](https://github.com/CoCreateJS/postgresql/commit/a4228b1094dd32cd3917bc0c65ee41128535f667))
* update git url ([ded91c2](https://github.com/CoCreateJS/postgresql/commit/ded91c2b0d047465a8b75d319ccefe413a31ef3d))
* update GitHub Actions to use latest versions and sync package.json description ([226b8b1](https://github.com/CoCreateJS/postgresql/commit/226b8b1255442db36bb4e2b01fff25443cf7f7ce))


### chore

* record package identity migration as breaking ([152f172](https://github.com/CoCreateJS/postgresql/commit/152f1726875129f48c70f5f9b1c14fc240b50150))


### Features

* aded dist ([b7153cc](https://github.com/CoCreateJS/postgresql/commit/b7153ccaf3b54dbfb32ebeda4baf899ba879cea4))
* bump all dependencies ([9927634](https://github.com/CoCreateJS/postgresql/commit/99276341fd6152257602ba18cd52aaf2bd3facd4))
* bumped all dependency versions ([331d01c](https://github.com/CoCreateJS/postgresql/commit/331d01cd7ed5e61b60698d6d63986ce4ca174080))
* dist build ([9a5aa5b](https://github.com/CoCreateJS/postgresql/commit/9a5aa5bf7d88bee7a86ccc91738419138a6b1b15))
* enhance package exports and add self-cleaning bundle plugin ([f8b1ac0](https://github.com/CoCreateJS/postgresql/commit/f8b1ac068ad7d0858b9950c3728bba37170970e0))
* Enhance PostgreSQL worker isolate with error handling and IPC support ([193a0a1](https://github.com/CoCreateJS/postgresql/commit/193a0a135877e1753949f2ecdfade8ef6fe93887))
* Implement PostgreSQL adapter with array, database, and object operations ([b192958](https://github.com/CoCreateJS/postgresql/commit/b1929583d4f793fe2e233510043241cd7e2c73ce))
* integrate SelfCleaningBundlePlugin into webpack configuration and remove installer config ([27a9bfa](https://github.com/CoCreateJS/postgresql/commit/27a9bfa8c9a050126248837285323faf5ac03793))


### BREAKING CHANGES

* Consumers must install packages from the @cocreate scope and use CoCreateJS repository identities; previous package and repository identities are no longer supported.

## [1.2.1](https://github.com/CoCreateJS/CoCreate-postgresql/compare/v1.2.0...v1.2.1) (2026-07-19)


### Bug Fixes

* set default branch to main ([56f710d](https://github.com/CoCreateJS/CoCreate-postgresql/commit/56f710d37ffdd444683719621668912b1740bc92))

# [1.2.0](https://github.com/CoCreateJS/CoCreate-postgresql/compare/v1.1.0...v1.2.0) (2026-07-19)


### Features

* update README.md to reflect PostgreSQL integration and enhance documentation ([ba33b21](https://github.com/CoCreateJS/CoCreate-postgresql/commit/ba33b211367c47430ef3ec8478a3f6e460fd0679))

# [1.1.0](https://github.com/CoCreateJS/CoCreate-postgresql/compare/v1.0.0...v1.1.0) (2026-07-18)


### Features

* update package.json description and keywords; migrate to ES modules in index.js ([b91abfa](https://github.com/CoCreateJS/CoCreate-postgresql/commit/b91abfaaf64923dda537fa541e43c1fa8ea6e377))

# 1.0.0 (2026-07-18)


### Features

* Initial Release ([6bf6913](https://github.com/CoCreateJS/CoCreate-postgresql/commit/6bf691359ad018d0d222d7001d81772e402da5a1))
