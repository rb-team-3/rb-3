<template>
    <div>
        <Head :title="$t('Score')" />
        
        <div class="container mx-auto">
            <!-- Header with Tabs and Filters -->
            <section class="bg-white rounded shadow">
                <div class="flex items-center justify-between p-4">
                    <!-- Tabs -->
                    <div class="flex items-center gap-4">
                        <button @click="switchTab('summary')" class="btn-indigo" :class="{ 'opacity-60': activeTab !== 'summary' }">{{ $t('Summary') }}</button>
                        <button @click="switchTab('action')" class="btn-indigo" :class="{ 'opacity-60': activeTab !== 'transaction' }">{{ $t('Transaction') }}</button>
                    </div>
                    
                    <!-- Filters -->
                    <div class="flex gap-4 items-center">
                        <div class="w-48">
                            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('Name') }}</label>
                            <select 
                                v-model="filters.name" 
                                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                @change="applyFilters"
                            >
                                <option value="">{{ $t('All Users') }}</option>
                                                            <option v-for="user in filteredUsers" :key="user.id" :value="user.first_name + ' ' + user.last_name">
                                {{ user.first_name }} {{ user.last_name }}
                            </option>
                            </select>
                        </div>
                        <div class="w-32">
                            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('Group') }}</label>
                            <select 
                                v-model="filters.group" 
                                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                @change="applyFilters"
                            >
                                <option value="">{{ $t('All Groups') }}</option>
                                <option v-for="group in groups" :key="group.id" :value="group.id">{{ group.name }}</option>
                            </select>
                        </div>
                        <div class="w-40">
                            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('Month') }}</label>
                            <input 
                                v-model="filters.month" 
                                type="month" 
                                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                @change="applyFilters"
                            >
                        </div>
                    </div>
                </div>
            </section>

            <section v-if="activeTab === 'summary'" class="bg-white rounded shadow mt-4 p-6">
                <h2 class="font-semibold mb-4">{{ $t('Summary') }}</h2>
                
                <div class="bg-white rounded-lg shadow overflow-hidden">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('name')">
                                    {{ $t('Name') }} {{ getSortIcon('name') }}
                                </th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('plan')">
                                    {{ $t('Plan') }} {{ getSortIcon('plan') }}
                                </th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('performance')">
                                    {{ $t('Performance') }} {{ getSortIcon('performance') }}
                                </th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('performance_summary')">
                                    {{ $t('Performance Summary') }} {{ getSortIcon('performance_summary') }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            <tr v-for="user in sortedUsers" :key="user.id" class="hover:bg-gray-50">
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <div class="ml-4">
                                            <div class="text-sm font-medium text-gray-900">{{ user.first_name }} {{ user.last_name }}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="text-sm text-gray-900">${{ user.plan }}</div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="text-sm text-red-600 font-medium">${{ user.performance }}</div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="text-sm text-gray-900 font-medium">${{ user.performance_summary }}</div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section v-if="activeTab === 'transaction'" class="bg-white rounded shadow mt-4 p-6">
                <h2 class="font-semibold mb-4">{{ $t('transaction') }}</h2>
                <div class="bg-white rounded-lg shadow overflow-hidden">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('name')">
                                    {{ $t('Name') }} {{ getSortIcon('name') }}
                                </th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('date')">
                                    {{ $t('Date') }} {{ getSortIcon('date') }}
                                </th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('type')">
                                    {{ $t('Type') }} {{ getSortIcon('type') }}
                                </th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" @click="sortBy('amount')">
                                    {{ $t('Amount') }} {{ getSortIcon('amount') }}
                                </th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            <tr v-for="amount in sortedAmounts" :key="amount.id" class="hover:bg-gray-50">
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="text-sm font-medium text-gray-900">{{ amount.name }}</div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="text-sm text-gray-900">{{ amount.date }}</div>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                        {{ amount.type }}
                                    </span>
                                </td>
                                <td class="px-6 py-4 whitespace-nowrap">
                                    <div class="text-sm font-medium text-gray-900">${{ amount.amount }}</div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
        </section>
        </div>
    </div>
</template>

<script>
import Layout from '@/Shared/Layout.vue'
import { Head, Link } from '@inertiajs/vue3'

export default {
    layout: Layout,
    components: { Head, Link },
    props: {
        title: {
            type: String,
            default: 'Score'
        },
        activeTab: {
            type: String,
            default: 'summary'
        },
        breadcrumb_title: {
            type: String,
            default: null,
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
            sortField: 'name',
            sortDirection: 'asc'
        }
    },
    computed: {
        filteredUsers() {
            if (!this.filters.group) {
                return this.usersWithGroups;
            }
            return this.usersWithGroups.filter(user => user.group_id == this.filters.group);
        },
        sortedUsers() {
            return [...this.users].sort((a, b) => {
                let aVal = a[this.sortField];
                let bVal = b[this.sortField];
                
                if (this.sortField === 'performance') {
                    aVal = parseFloat(aVal.replace(',', '')) || 0;
                    bVal = parseFloat(bVal.replace(',', '')) || 0;
                }
                
                if (this.sortField === 'plan') {
                    aVal = parseFloat(aVal) || 0;
                    bVal = parseFloat(bVal) || 0;
                }
                
                if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
                if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
        },
        sortedAmounts() {
            return [...this.amounts].sort((a, b) => {
                let aVal = a[this.sortField];
                let bVal = b[this.sortField];
                
                if (this.sortField === 'amount') {
                    aVal = parseFloat(aVal.replace('$', '').replace(',', ''));
                    bVal = parseFloat(bVal.replace('$', '').replace(',', ''));
                }
                
                if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
                if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
        }
    },
    methods: {
        getRoleBadgeClass(roleSlug) {
            const classes = {
                'admin': 'bg-red-100 text-red-800',
                'agent': 'bg-blue-100 text-blue-800',
                'customer': 'bg-green-100 text-green-800'
            };
            return classes[roleSlug] || 'bg-gray-100 text-gray-800';
        },
        getPerformanceBadgeClass(performance) {
            const classes = {
                'Excellent': 'bg-green-100 text-green-800',
                'Good': 'bg-blue-100 text-blue-800',
                'Average': 'bg-yellow-100 text-yellow-800',
                'Poor': 'bg-red-100 text-red-800'
            };
            return classes[performance] || 'bg-gray-100 text-gray-800';
        },
        sortBy(field) {
            if (this.sortField === field) {
                this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                this.sortField = field;
                this.sortDirection = 'asc';
            }
        },
        getSortIcon(field) {
            if (this.sortField !== field) return '';
            return this.sortDirection === 'asc' ? '↑' : '↓';
        },
        applyFilters() {
            const params = new URLSearchParams();
            if (this.filters.name) params.append('name', this.filters.name);
            if (this.filters.group) params.append('group', this.filters.group);
            if (this.filters.month) params.append('month', this.filters.month);
            
            const url = this.activeTab === 'summary' 
                ? route('score.summary') 
                : route('score.action');
            
            window.location.href = url + (params.toString() ? '?' + params.toString() : '');
        },
        
        switchTab(tab) {
            const params = new URLSearchParams();
            if (this.filters.name) params.append('name', this.filters.name);
            if (this.filters.group) params.append('group', this.filters.group);
            if (this.filters.month) params.append('month', this.filters.month);
            
            const url = tab === 'summary' 
                ? route('score.summary') 
                : route('score.action');
            
            window.location.href = url + (params.toString() ? '?' + params.toString() : '');
        }
    }
}
</script>