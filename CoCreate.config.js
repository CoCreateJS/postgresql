module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/postgresql",
                "pathname": "/docs/postgresql/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "postgresql",
                "content-type": "text/html",
                "public": "true"
            }
        }
    ]
};