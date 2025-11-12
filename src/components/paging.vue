<template>
  <!-- Pagination -->
  <nav class="flex items-center justify-center flex-wrap md:flex-row lg:justify-between pt-4"
    aria-label="Table navigation">
    <span
      class="text-sm font-normal text-gray-700 bg-gray-50 px-4 py-2 rounded-lg  mb-4 md:mb-0 w-full md:inline md:w-auto text-center md:text-left border border-gray-200">
      แสดง
      <span class="font-semibold text-gray-700">{{ firstRowNumber }} - {{ lastRowNumber }}</span>
      จาก <span class="font-semibold text-gray-700">{{ totalList }}</span>
    </span>

    <ul class="flex space-x-1 items-center ">
      <!-- ปุ่มก่อนหน้า -->
      <li @click="prev()">
        <a href="#"
          class="min-w-9 p-2 h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-200 transition  border border-gray-200">
          <i class="fa-solid fa-angle-left"></i>
        </a>
      </li>

      <!-- ปุ่มตัวเลข -->
      <li v-for="(index, idx) in pagination" :key="idx" @click="clickPage(index)">
        <a href="#" :class="index == currentPage
          ? 'min-w-9 p-2 h-9 mb-1.5 flex items-center justify-center rounded-lg bg-gray-700 text-white font-semibold  shadow-md'
          : 'min-w-9 p-2 h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-200 transition  border border-gray-200'
          ">
          {{ index }}
        </a>
      </li>

      <!-- ปุ่มถัดไป -->
      <li @click="next()">
        <a href="#"
          class="min-w-9 p-2  h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-700 hover:bg-gray-200 transition  border border-gray-200">
          <i class="fa-solid fa-angle-right"></i>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  props: {
    pageSize: {
      default: 5,
      required: false,
    },
    totalList: {
      required: false,
      default: 0,
    },
    selectedPage: {
      default: 1,
      required: false,
    },
  },
  data() {
    return {
      normalClass:
        "flex items-center justify-center px-2 lg:px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 transition",
      activeClass:
        "flex items-center justify-center px-2 lg:px-3 h-8 leading-tight text-gray-700 bg-gray-300 border border-gray-300 hover:bg-gray-100 hover:text-gray-700 transition",
      currentPage: 1,
      firstRowNumber: "",
      lastRowNumber: null,
    };
  },
  mounted() {
    this.currentPage = this.selectedPage;
    this.changeShowRowNumber();
  },
  watch: {
    pageSize(newPageSize) {
      this.currentPage = 1;
      this.changeShowRowNumber();
    },
    totalList(newTotalList) {
      this.currentPage = 1;
      // this.firstRowNumber = newTotalList === 0 ? 0 : 1;
      this.changeShowRowNumber();
    },
    selectedPage(newPage) {
      this.currentPage = newPage;
      this.changeShowRowNumber();
    },
  },
  computed: {
    // คำนวณจำนวนหน้าทั้งหมด
    totalPagination() {
      return Math.ceil(this.totalList / this.pageSize);
    },
    //ตัวเลขใน pagination
    pagination() {
      let pages = [];
      const ellipsis = "...";

      if (this.totalPagination <= 5) {
        // แสดงทั้งหมดถ้าหน้าน้อย
        pages = Array.from({ length: this.totalPagination }, (_, i) => i + 1);
      } else {
        pages.push(1); // หน้าแรก

        // ถ้าหน้าปัจจุบันห่างจากหน้า 2 มากเกินไป
        if (this.currentPage > 3) {
          pages.push(ellipsis);
        }

        // แสดงเลขก่อนหน้า ปัจจุบัน หลังหน้า
        const start = Math.max(2, this.currentPage - 1);
        const end = Math.min(this.totalPagination - 1, this.currentPage + 1);
        for (let i = start; i <= end; i++) {
          pages.push(i);
        }

        // ถ้าห่างจากหน้าสุดท้ายเกินไป ให้แสดง ...
        if (this.currentPage < this.totalPagination - 2) {
          pages.push(ellipsis);
        }

        pages.push(this.totalPagination); // หน้าสุดท้าย
      }

      return pages;
    },
  },
  methods: {
    // changeLastrow() {
    //   if (this.totalList < 10) {
    //     this.lastRowNumber = this.totalList;
    //   }
    // },
    // ฟังก์ชั่นที่ทำงานเมื่อผู้ใช้คลิกที่หมายเลขหน้า
    resetPage() {
      this.currentPage = 1;
      this.changeShowRowNumber();
    },
    clickPage(pageNo) {
      if (pageNo === "..." || pageNo < 1 || pageNo > this.totalPagination) return;
      this.currentPage = pageNo;
      // this.offset = (pageNo - 1) * this.pageSize;
      this.$emit("reloadData", pageNo);
      this.changeShowRowNumber();
    },
    changeShowRowNumber() {
      // เช็คว่า totalList เป็น 0 หรือไม่
      if (this.totalList === 0) {
        this.firstRowNumber = 0;
        this.lastRowNumber = 0;
        return;
      }

      if (this.currentPage > this.totalPagination) {
        this.currentPage = this.totalPagination;
      }

      if (this.currentPage < 1) {
        this.currentPage = 1;
      }

      this.firstRowNumber = (this.currentPage - 1) * this.pageSize + 1;
      this.lastRowNumber = this.currentPage * this.pageSize;

      if (this.lastRowNumber > this.totalList) {
        this.lastRowNumber = this.totalList;
      }
    },
    prev() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.clickPage(this.currentPage);
      }
    },
    next() {
      if (this.currentPage < this.totalPagination) {
        this.currentPage++;
        this.clickPage(this.currentPage);
      }
    },
  },
};
</script>
