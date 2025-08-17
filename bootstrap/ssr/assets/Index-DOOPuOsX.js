import { L as Layout } from "./Layout-DSMDCKv-.js";
import { Link, Head } from "@inertiajs/vue3";
import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./FlashMessages-BlPv0OK4.js";
import "./Dropdown-BYTnKJ1e.js";
import "@popperjs/core";
import "moment";
import "laravel-vue-i18n";
import "axios";
import "@heroicons/vue/24/outline";
const _sfc_main = {
  layout: Layout,
  components: { Head, Link },
  props: {
    title: {
      type: String,
      default: "Score"
    },
    activeTab: {
      type: String,
      default: "summary"
    },
    breadcrumb_title: {
      type: String,
      default: null
    },
    users: {
      type: Array,
      default: () => []
    },
    amounts: {
      type: Array,
      default: () => []
    },
    filters: {
      type: Object,
      default: () => ({})
    },
    groups: {
      type: Array,
      default: () => []
    },
    usersWithGroups: {
      type: Array,
      default: () => []
    },
    stats: {
      type: Object,
      default: () => ({
        total_users: 0,
        average_performance: 0,
        excellent: 0,
        good: 0
      })
    }
  },
  data() {
    return {
      sortField: "name",
      sortDirection: "asc"
    };
  },
  computed: {
    filteredUsers() {
      if (!this.filters.group) {
        return this.usersWithGroups;
      }
      return this.usersWithGroups.filter((user) => user.group_id == this.filters.group);
    },
    sortedUsers() {
      return [...this.users].sort((a, b) => {
        let aVal = a[this.sortField];
        let bVal = b[this.sortField];
        if (this.sortField === "performance") {
          aVal = parseFloat(aVal.replace(",", "")) || 0;
          bVal = parseFloat(bVal.replace(",", "")) || 0;
        }
        if (this.sortField === "plan") {
          aVal = parseFloat(aVal) || 0;
          bVal = parseFloat(bVal) || 0;
        }
        if (aVal < bVal) return this.sortDirection === "asc" ? -1 : 1;
        if (aVal > bVal) return this.sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    },
    sortedAmounts() {
      return [...this.amounts].sort((a, b) => {
        let aVal = a[this.sortField];
        let bVal = b[this.sortField];
        if (this.sortField === "amount") {
          aVal = parseFloat(aVal.replace("$", "").replace(",", ""));
          bVal = parseFloat(bVal.replace("$", "").replace(",", ""));
        }
        if (aVal < bVal) return this.sortDirection === "asc" ? -1 : 1;
        if (aVal > bVal) return this.sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }
  },
  methods: {
    getRoleBadgeClass(roleSlug) {
      const classes = {
        "admin": "bg-red-100 text-red-800",
        "agent": "bg-blue-100 text-blue-800",
        "customer": "bg-green-100 text-green-800"
      };
      return classes[roleSlug] || "bg-gray-100 text-gray-800";
    },
    getPerformanceBadgeClass(performance) {
      const classes = {
        "Excellent": "bg-green-100 text-green-800",
        "Good": "bg-blue-100 text-blue-800",
        "Average": "bg-yellow-100 text-yellow-800",
        "Poor": "bg-red-100 text-red-800"
      };
      return classes[performance] || "bg-gray-100 text-gray-800";
    },
    sortBy(field) {
      if (this.sortField === field) {
        this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
      } else {
        this.sortField = field;
        this.sortDirection = "asc";
      }
    },
    getSortIcon(field) {
      if (this.sortField !== field) return "";
      return this.sortDirection === "asc" ? "↑" : "↓";
    },
    applyFilters() {
      const params = new URLSearchParams();
      if (this.filters.name) params.append("name", this.filters.name);
      if (this.filters.group) params.append("group", this.filters.group);
      if (this.filters.month) params.append("month", this.filters.month);
      const url = this.activeTab === "summary" ? route("score.summary") : route("score.action");
      window.location.href = url + (params.toString() ? "?" + params.toString() : "");
    },
    switchTab(tab) {
      const params = new URLSearchParams();
      if (this.filters.name) params.append("name", this.filters.name);
      if (this.filters.group) params.append("group", this.filters.group);
      if (this.filters.month) params.append("month", this.filters.month);
      const url = tab === "summary" ? route("score.summary") : route("score.action");
      window.location.href = url + (params.toString() ? "?" + params.toString() : "");
    }
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Head = resolveComponent("Head");
  _push(`<div${ssrRenderAttrs(_attrs)}>`);
  _push(ssrRenderComponent(_component_Head, {
    title: _ctx.$t("Score")
  }, null, _parent));
  _push(`<div class="container mx-auto"><section class="bg-white rounded shadow"><div class="flex items-center justify-between p-4"><div class="flex items-center gap-4"><button class="${ssrRenderClass([{ "opacity-60": $props.activeTab !== "summary" }, "btn-indigo"])}">${ssrInterpolate(_ctx.$t("Summary"))}</button><button class="${ssrRenderClass([{ "opacity-60": $props.activeTab !== "transaction" }, "btn-indigo"])}">${ssrInterpolate(_ctx.$t("Transaction"))}</button></div><div class="flex gap-4 items-center"><div class="w-48"><label class="block text-sm font-medium text-gray-700 mb-1">${ssrInterpolate(_ctx.$t("Name"))}</label><select class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value=""${ssrIncludeBooleanAttr(Array.isArray($props.filters.name) ? ssrLooseContain($props.filters.name, "") : ssrLooseEqual($props.filters.name, "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("All Users"))}</option><!--[-->`);
  ssrRenderList($options.filteredUsers, (user) => {
    _push(`<option${ssrRenderAttr("value", user.first_name + " " + user.last_name)}${ssrIncludeBooleanAttr(Array.isArray($props.filters.name) ? ssrLooseContain($props.filters.name, user.first_name + " " + user.last_name) : ssrLooseEqual($props.filters.name, user.first_name + " " + user.last_name)) ? " selected" : ""}>${ssrInterpolate(user.first_name)} ${ssrInterpolate(user.last_name)}</option>`);
  });
  _push(`<!--]--></select></div><div class="w-32"><label class="block text-sm font-medium text-gray-700 mb-1">${ssrInterpolate(_ctx.$t("Group"))}</label><select class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value=""${ssrIncludeBooleanAttr(Array.isArray($props.filters.group) ? ssrLooseContain($props.filters.group, "") : ssrLooseEqual($props.filters.group, "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("All Groups"))}</option><!--[-->`);
  ssrRenderList($props.groups, (group) => {
    _push(`<option${ssrRenderAttr("value", group.id)}${ssrIncludeBooleanAttr(Array.isArray($props.filters.group) ? ssrLooseContain($props.filters.group, group.id) : ssrLooseEqual($props.filters.group, group.id)) ? " selected" : ""}>${ssrInterpolate(group.name)}</option>`);
  });
  _push(`<!--]--></select></div><div class="w-40"><label class="block text-sm font-medium text-gray-700 mb-1">${ssrInterpolate(_ctx.$t("Month"))}</label><input${ssrRenderAttr("value", $props.filters.month)} type="month" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"></div></div></div></section>`);
  if ($props.activeTab === "summary") {
    _push(`<section class="bg-white rounded shadow mt-4 p-6"><h2 class="font-semibold mb-4">${ssrInterpolate(_ctx.$t("Summary"))}</h2><div class="bg-white rounded-lg shadow overflow-hidden"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Name"))} ${ssrInterpolate($options.getSortIcon("name"))}</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Plan"))} ${ssrInterpolate($options.getSortIcon("plan"))}</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Performance"))} ${ssrInterpolate($options.getSortIcon("performance"))}</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Performance Summary"))} ${ssrInterpolate($options.getSortIcon("performance_summary"))}</th></tr></thead><tbody class="bg-white divide-y divide-gray-200"><!--[-->`);
    ssrRenderList($options.sortedUsers, (user) => {
      _push(`<tr class="hover:bg-gray-50"><td class="px-6 py-4 whitespace-nowrap"><div class="flex items-center"><div class="ml-4"><div class="text-sm font-medium text-gray-900">${ssrInterpolate(user.first_name)} ${ssrInterpolate(user.last_name)}</div></div></div></td><td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-gray-900">$${ssrInterpolate(user.plan)}</div></td><td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-red-600 font-medium">$${ssrInterpolate(user.performance)}</div></td><td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-gray-900 font-medium">$${ssrInterpolate(user.performance_summary)}</div></td></tr>`);
    });
    _push(`<!--]--></tbody></table></div></section>`);
  } else {
    _push(`<!---->`);
  }
  if ($props.activeTab === "transaction") {
    _push(`<section class="bg-white rounded shadow mt-4 p-6"><h2 class="font-semibold mb-4">${ssrInterpolate(_ctx.$t("transaction"))}</h2><div class="bg-white rounded-lg shadow overflow-hidden"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Name"))} ${ssrInterpolate($options.getSortIcon("name"))}</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Date"))} ${ssrInterpolate($options.getSortIcon("date"))}</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Type"))} ${ssrInterpolate($options.getSortIcon("type"))}</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer">${ssrInterpolate(_ctx.$t("Amount"))} ${ssrInterpolate($options.getSortIcon("amount"))}</th></tr></thead><tbody class="bg-white divide-y divide-gray-200"><!--[-->`);
    ssrRenderList($options.sortedAmounts, (amount) => {
      _push(`<tr class="hover:bg-gray-50"><td class="px-6 py-4 whitespace-nowrap"><div class="text-sm font-medium text-gray-900">${ssrInterpolate(amount.name)}</div></td><td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-gray-900">${ssrInterpolate(amount.date)}</div></td><td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">${ssrInterpolate(amount.type)}</span></td><td class="px-6 py-4 whitespace-nowrap"><div class="text-sm font-medium text-gray-900">$${ssrInterpolate(amount.amount)}</div></td></tr>`);
    });
    _push(`<!--]--></tbody></table></div></section>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Score/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  Index as default
};
