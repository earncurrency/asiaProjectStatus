<template>
    <navbar />
    <div class="max-w-4xl mx-auto py-6 px-4">
        <h1 class="text-xl font-bold mb-6">ประวัติการส่งข้อมูลปัญหาหน้างาน</h1>

        <div class="space-y-4">
            <div v-for="(issue, index) in issues" :key="index"
                class="bg-white border border-gray-200 rounded-xl shadow p-4">
                <!-- แถวบน: โค้ดโครงการ + วันที่ส่ง -->
                <div class="flex justify-between items-center mb-2">
                    <h2 class="font-semibold text-gray-800">{{ issue.projectCode }}</h2>

                </div>

                <!-- รายละเอียด -->
                <p class="text-gray-700 mb-4">{{ issue.description }}</p>

                <!-- ไฟล์แนบ -->
                <div class="mt-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                    <template v-for="(file, index) in issue.files" :key="index">
                        <div
                            class="flex flex-col items-center justify-center border border-gray-300 rounded-md p-1 text-xs text-center overflow-hidden">
                            <template v-if="file.type === 'image'">
                                <img :src="file.content" alt="preview"
                                    class="object-cover w-full h-20 rounded-md mb-1" />
                            </template>
                            <template v-else>
                                <div class="w-full h-20 flex items-center justify-center bg-gray-100 rounded-md mb-1">
                                    <i class="fa-solid fa-file text-lg"></i>
                                </div>
                            </template>
                            <span>{{ file.name }}</span>
                        </div>
                    </template>
                </div>

            </div>
        </div>
    </div>
</template>

<script>
import navbar from "@/components/navbar.vue";
import pagination from "@/components/paging.vue";
export default {
    components: { navbar, pagination },
    data() {
        return {
            dataPaging: {
                pageNumber: 1,
                rows: 10,
                totalList: "",
                status: "",
            },
            issues: [
                {
                    projectCode: "PJ-001",
                    description: "รายละเอียดของปัญหา รายละเอียดของปัญหา รายละเอียดของปัญหา รายละเอียดของปัญหา รายละเอียดของปัญหา รายละเอียดของปัญหา",
                    files: [
                        { name: "photo1.jpg", type: "image", content: "https://media.tenor.com/1W-HKNvj8UoAAAAM/cat.gif" },
                        { name: "photo2.jpg", type: "image", content: "https://media.tenor.com/1W-HKNvj8UoAAAAM/cat.gif" },
                        { name: "photo3.jpg", type: "image", content: "https://media.tenor.com/1W-HKNvj8UoAAAAM/cat.gif" },
                        { name: "photo4.jpg", type: "image", content: "https://media.tenor.com/1W-HKNvj8UoAAAAM/cat.gif" },
                        { name: "document.pdf", type: "file", content: null }
                    ]
                },
                {
                    projectCode: "PJ-002",
                    description: "รายละเอียดของปัญหาที่รายละเอียดของปัญหาที่รายละเอียดของปัญหาที่รายละเอียดของปัญหาที่รายละเอียดของปัญหาที่รายละเอียดของปัญหาที่รายละเอียดของปัญหาที่",
                    files: [
                        { name: "photo2.png", type: "image", content: "https://unchainedcrypto.com/wp-content/uploads/2024/08/Untitled-design.png" },
                        { name: "document.pdf", type: "file", content: null }
                    ]
                },
            ]
        };
    }
};
</script>


