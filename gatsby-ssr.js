const React = require("react")
exports.wrapRootElement = require("./src/components/headerDrop").wrapRootElement

// Restore the saved palette before the browser paints the static page.
exports.onRenderBody = ({ setHeadComponents, setHtmlAttributes }) => {
  setHtmlAttributes({ className: "dark-mode" })
  setHeadComponents([
    React.createElement("script", {
      key: "portfolio-theme",
      dangerouslySetInnerHTML: {
        __html: `try {
          if (localStorage.getItem("portfolio-theme") === "light") {
            document.documentElement.classList.remove("dark-mode")
          }
        } catch (e) {}`,
      },
    }),
  ])
}
