<template>
    <div class="p-6 px-20 min-h-screen w-full mx-auto">
        <div class="flex items-center my-8 gap-4 justify-between">
            <h1 class="text-2xl font-bold text-gray-800">
                Dashboard สถานะโครงการ
            </h1>

            <div class="">
                <div class="flex items-center bg-white shadow-sm rounded-lg px-4 py-2 border border-gray-200 w-100">
                    <i class="fa-solid fa-magnifying-glass text-gray-700 mr-3"></i>
                    <input type="text" placeholder="ค้นหาโครงการ..."
                        class="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400" />
                </div>
            </div>
        </div>

        <div ref="listContainer"
            class="space-y-6 overflow-y-auto max-h-[calc(95vh-180px)] border-2 border-dashed border-gray-400 p-4 rounded-lg scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">

            <div v-for="data in listData"
                class="bg-gray-50 shadow rounded-xl border border-gray-200 p-5 transition-all">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-lg font-semibold text-gray-800">
                        {{ data.code }} - {{ data.title }}
                    </h2>
                </div>

                <!-- 8 ช่องแนวนอน -->
                <div class="grid grid-cols-8 items-center gap-2 ">

                    <!-- เสนอราคา -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-quote`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">เสนอราคา</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-red-200 text-gray-600">
                                    1
                                </div>
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-yellow-200 text-gray-600">
                                    1
                                </div>
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-green-200 text-gray-600">
                                    1
                                </div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-quote` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-quote`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(quote, index) in currentQuote" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ quote.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- ตกลงซื้อขาย -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-deal`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">ตกลงซื้อขาย</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-gray-200 text-gray-600">
                                    1</div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-deal` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-deal`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(deal, index) in currentDeal" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ deal.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- เริ่มงาน -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-start`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">เริ่มงาน</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-gray-200 text-gray-600">
                                    1</div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-start` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-start`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(start, index) in currentStart" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ start.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- ส่งมอบงาน -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-give`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">ส่งมอบงาน</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-gray-200 text-gray-600">
                                    1</div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-give` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-give`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(give, index) in currentGive" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ give.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- รับมอบงาน -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-accept`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">รับมอบงาน</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-gray-200 text-gray-600">
                                    1</div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-accept` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-accept`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(accept, index) in currentAccept" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ accept.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- วางบิล -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-bill`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">วางบิล</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-gray-200 text-gray-600">
                                    1</div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-bill` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-bill`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(bill, index) in currentBill" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ bill.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- รับเงิน -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-money`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">รับเงิน</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-gray-200 text-gray-600">
                                    1</div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-money` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-money`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(money, index) in currentMoney" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ money.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>

                    <!-- ปิดงาน -->
                    <div class="relative">
                        <button @click.stop="toggleDropdown(`${data.id}-close`, data.id)"
                            class="flex items-center justify-between bg-white border border-gray-200 gap-2 p-2 py-3 rounded-md w-full cursor-pointer">
                            <div class="text-md text-gray-700 whitespace-nowrap">ปิดงาน</div>
                            <div class="flex items-center gap-1">
                                <div
                                    class="w-6 h-6 flex items-center justify-center rounded-full font-semibold text-sm shadow-sm bg-gray-200 text-gray-600">
                                    1</div>
                                <svg width="1.2em" height="1.2em" stroke-width="2" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg" color="currentColor"
                                    :class="['transition-transform duration-200', { 'rotate-180': openDropdown === `${data.id}-close` }]">
                                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>
                            </div>
                        </button>
                        <transition>
                            <div v-show="openDropdown === `${data.id}-close`"
                                class="absolute left-0 mt-2 w-full origin-top rounded-md shadow-lg bg-white border border-gray-100 z-50">
                                <div class="py-1">
                                    <a v-for="(close, index) in currentClose" :key="index"
                                        class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer">
                                        {{ close.name }}</a>
                                </div>
                            </div>
                        </transition>
                    </div>
                </div>
            </div>
        </div>

        <pagination ref="paginationRef" :pageSize="dataPaging.rows" :totalList="dataPaging.totalList"
            @reloadData="reloadData" />
    </div>

</template>

<script>
import axios from "axios";
import pagination from "@/components/paging.vue";
export default {
    components: { pagination },
    data() {
        return {
            openDropdown: null,
            apiUrl: "https://app.asiagroup1999.co.th/app/",

            listContainer: null,

            dataPaging: {
                pageNumber: 1,
                rows: 10,
                totalList: "",
                status: "",
            },

            listData: [],

            currentQuote: [],
            currentDeal: [],
            currentStart: [],
            currentGive: [],
            currentAccept: [],
            currentBill: [],
            currentMoney: [],
            currentClose: [],

            allQuote: [
                { projectId: 18554, name: "เสนอราคา 1" },
                { projectId: 18554, name: "เสนอราคา 2" },
                { projectId: 18027, name: "เสนอราคา 1" },
                { projectId: 18027, name: "เสนอราคา 2" },
                { projectId: 21325, name: "เสนอราคา 1" },
                { projectId: 21325, name: "เสนอราคา 2" },
                { projectId: 21326, name: "เสนอราคา 1" },
                { projectId: 21326, name: "เสนอราคา 2" },
                { projectId: 21326, name: "เสนอราคา 3" },
                { projectId: 24698, name: "เสนอราคา 1" },
            ],
            allDeal: [
                { projectId: 18554, name: "ตกลงซื้อขาย 1" },
                { projectId: 18554, name: "ตกลงซื้อขาย 2" },
                { projectId: 18554, name: "ตกลงซื้อขาย 3" },
                { projectId: 18027, name: "ตกลงซื้อขาย 1" },
                { projectId: 21325, name: "ตกลงซื้อขาย 1" },
                { projectId: 21326, name: "ตกลงซื้อขาย 2" },
                { projectId: 24698, name: "ตกลงซื้อขาย 1" },
            ],
            allStart: [
                { projectId: 18554, name: "เริ่มงาน 1" },
                { projectId: 18554, name: "เริ่มงาน 2" },
                { projectId: 18027, name: "เริ่มงาน 1" },
                { projectId: 18027, name: "เริ่มงาน 2" },
                { projectId: 18027, name: "เริ่มงาน 3" },
                { projectId: 21325, name: "เริ่มงาน 1" },
                { projectId: 21326, name: "เริ่มงาน 2" },
                { projectId: 24698, name: "เริ่มงาน 1" },
            ],
            allGive: [
                { projectId: 18554, name: "ส่งมอบงาน 1" },
                { projectId: 18554, name: "ส่งมอบงาน 2" },
                { projectId: 18027, name: "ส่งมอบงาน 1" },
                { projectId: 18027, name: "ส่งมอบงาน 2" },
                { projectId: 18027, name: "ส่งมอบงาน 3" },
                { projectId: 21325, name: "ส่งมอบงาน 1" },
                { projectId: 21326, name: "ส่งมอบงาน 2" },
                { projectId: 24698, name: "ส่งมอบงาน 1" },
            ],
            allAccept: [
                { projectId: 18554, name: "รับมอบงาน 1" },
                { projectId: 18554, name: "รับมอบงาน 2" },
                { projectId: 18027, name: "รับมอบงาน 1" },
                { projectId: 18027, name: "รับมอบงาน 2" },
                { projectId: 18027, name: "รับมอบงาน 3" },
                { projectId: 21325, name: "รับมอบงาน 1" },
                { projectId: 21326, name: "รับมอบงาน 2" },
                { projectId: 24698, name: "รับมอบงาน 1" },
            ],
            allBill: [
                { projectId: 18554, name: "วางบิล 1" },
                { projectId: 18554, name: "วางบิล 2" },
                { projectId: 18027, name: "วางบิล 1" },
                { projectId: 18027, name: "วางบิล 2" },
                { projectId: 18027, name: "วางบิล 3" },
                { projectId: 21325, name: "วางบิล 1" },
                { projectId: 21326, name: "วางบิล 2" },
                { projectId: 24698, name: "วางบิล 1" },
            ],
            allMoney: [
                { projectId: 18554, name: "รับเงิน 1" },
                { projectId: 18554, name: "รับเงิน 2" },
                { projectId: 18027, name: "รับเงิน 1" },
                { projectId: 18027, name: "รับเงิน 2" },
                { projectId: 18027, name: "รับเงิน 3" },
                { projectId: 21325, name: "รับเงิน 1" },
                { projectId: 21326, name: "รับเงิน 2" },
                { projectId: 24698, name: "รับเงิน 1" },
            ],
            allClose: [
                { projectId: 18554, name: "ปิดงาน 1" },
                { projectId: 18554, name: "ปิดงาน 2" },
                { projectId: 18027, name: "ปิดงาน 1" },
                { projectId: 18027, name: "ปิดงาน 2" },
                { projectId: 18027, name: "ปิดงาน 3" },
                { projectId: 21325, name: "ปิดงาน 1" },
                { projectId: 21326, name: "ปิดงาน 2" },
                { projectId: 24698, name: "ปิดงาน 1" },
            ],


        };
    },
    mounted() {
        this.getListData();

    },
    methods: {

        async getListData() {
            
            try {
                const response = await axios.get(
                    `${this.apiUrl}sale/project-place?action=listProject&rows=${this.dataPaging.rows}&page=${this.dataPaging.pageNumber}`
                );
                const data = response.data;
                this.listData = data.rows;
                this.dataPaging.totalList = data.total;

                console.log("listData : ", response.data)

            } catch (error) {
                console.error("เกิดข้อผิดพลาดในการแสดงข้อมูล :", error);
            }
        },
        async reloadData(pageNo) {
            if (pageNo) {
                this.dataPaging.pageNumber = pageNo;
            } else {
                this.dataPaging.pageNumber = 1;
            }

            await this.getListData();

            // เลื่อน container ไปบนสุด
            this.$nextTick(() => {
                if (this.$refs.listContainer) {
                    this.$refs.listContainer.scrollTop = 0;
                }
            });
        },

        toggleDropdown(name, id) {
            // toggle เปิด/ปิด
            if (this.openDropdown === name) {
                this.openDropdown = null;
                this.currentQuote = [];
                this.currentStart = [];
            } else {
                this.openDropdown = name;

                // ตรวจประเภท dropdown จาก name
                if (name.includes("quote")) {
                    this.currentQuote = this.allQuote.filter((p) => p.projectId === id);
                }
                else if (name.includes("deal")) {
                    this.currentDeal = this.allDeal.filter((p) => p.projectId === id);
                }
                else if (name.includes("start")) {
                    this.currentStart = this.allStart.filter((p) => p.projectId === id);
                }
                else if (name.includes("give")) {
                    this.currentGive = this.allGive.filter((p) => p.projectId === id);
                }
                else if (name.includes("accept")) {
                    this.currentAccept = this.allAccept.filter((p) => p.projectId === id);
                }
                else if (name.includes("bill")) {
                    this.currentBill = this.allBill.filter((p) => p.projectId === id);
                }
                else if (name.includes("money")) {
                    this.currentMoney = this.allMoney.filter((p) => p.projectId === id);
                }
                else if (name.includes("close")) {
                    this.currentClose = this.allClose.filter((p) => p.projectId === id);
                }
            }
        },


    },
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Prompt:wght@400;700&display=swap");

body {
    font-family: "Prompt", sans-serif;
}
</style>
