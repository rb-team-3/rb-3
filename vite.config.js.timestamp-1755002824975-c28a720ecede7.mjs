// vite.config.js
import { createRequire } from "node:module";
import { defineConfig } from "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/node_modules/vite/dist/node/index.js";
import laravel from "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/node_modules/laravel-vite-plugin/dist/index.js";
import vue from "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import svgLoader from "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/node_modules/vite-svg-loader/index.js";
import i18n from "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/node_modules/laravel-vue-i18n/dist/vite.mjs";
import { nodePolyfills } from "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/node_modules/vite-plugin-node-polyfills/dist/index.js";
import ckeditor5 from "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/node_modules/@ckeditor/vite-plugin-ckeditor5/dist/index.mjs";
var __vite_injected_original_import_meta_url = "file:///C:/Users/code/Documents/Softros%20LAN%20Messenger/Hammy%20-%202025%20August%2011/helpdesk-412nulled/codecanyon-40309046-helpdesk-online-ticket-support-and-management-including-front-pages/HelpDesk/vite.config.js";
var require2 = createRequire(__vite_injected_original_import_meta_url);
var vite_config_default = defineConfig({
  plugins: [
    nodePolyfills(),
    laravel({
      input: "resources/js/app.js",
      ssr: "resources/js/ssr.js",
      refresh: true
    }),
    vue({
      template: {
        transformAssetUrls: {
          base: null,
          includeAbsolute: false
        }
      }
    }),
    svgLoader(),
    i18n(),
    ckeditor5({ theme: require2.resolve("@ckeditor/ckeditor5-theme-lark") })
  ],
  optimizeDeps: {
    include: ["codemirror-editor-vue3"]
  },
  build: {
    commonjsOptions: {
      // include: ['ckeditor5'],
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxjb2RlXFxcXERvY3VtZW50c1xcXFxTb2Z0cm9zIExBTiBNZXNzZW5nZXJcXFxcSGFtbXkgLSAyMDI1IEF1Z3VzdCAxMVxcXFxoZWxwZGVzay00MTJudWxsZWRcXFxcY29kZWNhbnlvbi00MDMwOTA0Ni1oZWxwZGVzay1vbmxpbmUtdGlja2V0LXN1cHBvcnQtYW5kLW1hbmFnZW1lbnQtaW5jbHVkaW5nLWZyb250LXBhZ2VzXFxcXEhlbHBEZXNrXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxjb2RlXFxcXERvY3VtZW50c1xcXFxTb2Z0cm9zIExBTiBNZXNzZW5nZXJcXFxcSGFtbXkgLSAyMDI1IEF1Z3VzdCAxMVxcXFxoZWxwZGVzay00MTJudWxsZWRcXFxcY29kZWNhbnlvbi00MDMwOTA0Ni1oZWxwZGVzay1vbmxpbmUtdGlja2V0LXN1cHBvcnQtYW5kLW1hbmFnZW1lbnQtaW5jbHVkaW5nLWZyb250LXBhZ2VzXFxcXEhlbHBEZXNrXFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9jb2RlL0RvY3VtZW50cy9Tb2Z0cm9zJTIwTEFOJTIwTWVzc2VuZ2VyL0hhbW15JTIwLSUyMDIwMjUlMjBBdWd1c3QlMjAxMS9oZWxwZGVzay00MTJudWxsZWQvY29kZWNhbnlvbi00MDMwOTA0Ni1oZWxwZGVzay1vbmxpbmUtdGlja2V0LXN1cHBvcnQtYW5kLW1hbmFnZW1lbnQtaW5jbHVkaW5nLWZyb250LXBhZ2VzL0hlbHBEZXNrL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgY3JlYXRlUmVxdWlyZSB9IGZyb20gJ25vZGU6bW9kdWxlJztcbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGUnO1xuaW1wb3J0IGxhcmF2ZWwgZnJvbSAnbGFyYXZlbC12aXRlLXBsdWdpbic7XG5pbXBvcnQgdnVlIGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZSc7XG5pbXBvcnQgc3ZnTG9hZGVyIGZyb20gJ3ZpdGUtc3ZnLWxvYWRlcic7XG5pbXBvcnQgaTE4biBmcm9tICdsYXJhdmVsLXZ1ZS1pMThuL3ZpdGUnO1xuaW1wb3J0IHsgbm9kZVBvbHlmaWxscyB9IGZyb20gJ3ZpdGUtcGx1Z2luLW5vZGUtcG9seWZpbGxzJ1xuaW1wb3J0IGNrZWRpdG9yNSBmcm9tICdAY2tlZGl0b3Ivdml0ZS1wbHVnaW4tY2tlZGl0b3I1JztcblxuY29uc3QgcmVxdWlyZSA9IGNyZWF0ZVJlcXVpcmUoIGltcG9ydC5tZXRhLnVybCApO1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgICBwbHVnaW5zOiBbXG4gICAgICAgIG5vZGVQb2x5ZmlsbHMoKSxcbiAgICAgICAgbGFyYXZlbCh7XG4gICAgICAgICAgICBpbnB1dDogJ3Jlc291cmNlcy9qcy9hcHAuanMnLFxuICAgICAgICAgICAgc3NyOiAncmVzb3VyY2VzL2pzL3Nzci5qcycsXG4gICAgICAgICAgICByZWZyZXNoOiB0cnVlLFxuICAgICAgICB9KSxcblxuICAgICAgICB2dWUoe1xuICAgICAgICAgICAgdGVtcGxhdGU6IHtcbiAgICAgICAgICAgICAgICB0cmFuc2Zvcm1Bc3NldFVybHM6IHtcbiAgICAgICAgICAgICAgICAgICAgYmFzZTogbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgaW5jbHVkZUFic29sdXRlOiBmYWxzZSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSksXG4gICAgICAgIHN2Z0xvYWRlcigpLFxuICAgICAgICBpMThuKCksXG4gICAgICAgIGNrZWRpdG9yNSggeyB0aGVtZTogcmVxdWlyZS5yZXNvbHZlKCAnQGNrZWRpdG9yL2NrZWRpdG9yNS10aGVtZS1sYXJrJyApIH0gKVxuICAgIF0sXG4gICAgb3B0aW1pemVEZXBzOiB7XG4gICAgICAgIGluY2x1ZGU6IFsnY29kZW1pcnJvci1lZGl0b3ItdnVlMyddXG4gICAgfSxcbiAgICBidWlsZDoge1xuICAgICAgICBjb21tb25qc09wdGlvbnM6IHtcbiAgICAgICAgICAgIC8vIGluY2x1ZGU6IFsnY2tlZGl0b3I1J10sXG4gICAgICAgIH0sXG4gICAgfSxcblxufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXd2QixTQUFTLHFCQUFxQjtBQUN0eEIsU0FBUyxvQkFBb0I7QUFDN0IsT0FBTyxhQUFhO0FBQ3BCLE9BQU8sU0FBUztBQUNoQixPQUFPLGVBQWU7QUFDdEIsT0FBTyxVQUFVO0FBQ2pCLFNBQVMscUJBQXFCO0FBQzlCLE9BQU8sZUFBZTtBQVBtZCxJQUFNLDJDQUEyQztBQVMxaEIsSUFBTUEsV0FBVSxjQUFlLHdDQUFnQjtBQUMvQyxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUN4QixTQUFTO0FBQUEsSUFDTCxjQUFjO0FBQUEsSUFDZCxRQUFRO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxLQUFLO0FBQUEsTUFDTCxTQUFTO0FBQUEsSUFDYixDQUFDO0FBQUEsSUFFRCxJQUFJO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDTixvQkFBb0I7QUFBQSxVQUNoQixNQUFNO0FBQUEsVUFDTixpQkFBaUI7QUFBQSxRQUNyQjtBQUFBLE1BQ0o7QUFBQSxJQUNKLENBQUM7QUFBQSxJQUNELFVBQVU7QUFBQSxJQUNWLEtBQUs7QUFBQSxJQUNMLFVBQVcsRUFBRSxPQUFPQSxTQUFRLFFBQVMsZ0NBQWlDLEVBQUUsQ0FBRTtBQUFBLEVBQzlFO0FBQUEsRUFDQSxjQUFjO0FBQUEsSUFDVixTQUFTLENBQUMsd0JBQXdCO0FBQUEsRUFDdEM7QUFBQSxFQUNBLE9BQU87QUFBQSxJQUNILGlCQUFpQjtBQUFBO0FBQUEsSUFFakI7QUFBQSxFQUNKO0FBRUosQ0FBQzsiLAogICJuYW1lcyI6IFsicmVxdWlyZSJdCn0K
