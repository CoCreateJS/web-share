module.exports = {
    organizationId: "",
    key: "",
    host: "",
    sources: [
        {
            array: "files",
            object: {
                name: "index.html",
                path: "/docs/web-share",
                pathname: "/docs/web-share/index.html",
                src: "{{./docs/index.html}}",
                host: ["CoCreateJS.com", "general.CoCreateJS.com"],
                directory: "web-share",
                "content-type": "{{content-type}}",
                public: "true"
            }
        }
    ]
};
