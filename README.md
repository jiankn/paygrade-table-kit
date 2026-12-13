# Paygrade Table Kit 1.0.0
Offline JavaScript helpers for 2026 U.S. military basic pay table imports. Grade keys and column labels follow [Military Pay Chart](https://militarypaychart.org/). No rates or personal data required. This checks structure only, including combinations where a table cell may be empty.

Run npm test and npm run build with Node 22. Open docs/index.html for the parser, clean for normalization, audit for duplicate checks and fixtures for blank test data. The api directory accompanies worker.mjs for Cloudflare Workers.

Install from a checkout with npm pack then npm install ./paygrade-table-kit-1.0.0.tgz in your consumer project.

    import {cell,grade} from "paygrade-table-kit"
    console.log(cell("e5,4")) // {grade:"E-5",band:4}

Invalid inputs throw. Band zero denotes the first column. Supply only simple unquoted keys. Report schema issues via GitHub Issues. MIT.

## Go CSV reader
Use go get github.com/jiankn/paygrade-table-kit@v1.0.0 and import the module as paygrade. Call paygrade.Read(reader) on headerless CSV with canonical grades such as E-5,4. Quoted fields are supported. Errors reject the whole import, including duplicate keys. Run go test ./... for examples.
