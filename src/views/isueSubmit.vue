<template>
    <navbar />
    <div class="max-w-4xl mx-auto py-6 px-4">
        <h1 class="text-xl font-bold mb-6">ส่งข้อมูลปัญหาหน้างาน</h1>

        <form @submit.prevent="submitForm" class="bg-white shadow-md rounded-xl p-6 space-y-4 border border-gray-200">

            <!-- ช่องกรอกชื่อรหัสโครงการ -->
            <div>
                <label class="block text-gray-700 font-semibold mb-1">ชื่อรหัสโครงการ</label>
                <input v-model="form.projectCode" type="text" placeholder="กรอกชื่อรหัสโครงการ"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                    required />
            </div>

            <!-- ช่องกรอกรายละเอียด -->
            <div>
                <label class="block text-gray-700 font-semibold mb-1">คำอธิบายรายละเอียด</label>
                <textarea v-model="form.description" rows="4" placeholder="กรอกรายละเอียดหรือข้อมูลเพิ่มเติม..."
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 resize-none focus:ring-2 focus:ring-blue-400 outline-none"
                    required></textarea>
            </div>

            <div>
                <!-- Input เลือกไฟล์ -->
        
                <div class="flex items-center gap-4 mb-2">
                    <label for="image-upload-borrow"
                        class="cursor-pointer flex-1 text-center font-medium text-sm py-2 px-4 rounded-lg border-2 border-blue-500 text-blue-500 transition-colors duration-200">
                        <i class="fa-solid fa-cloud-arrow-up mr-2"></i> เพิ่มรูป
                    </label>
                    <input type="file" id="image-upload-borrow" multiple class="hidden"
                        @change="handleFileUpload">
                </div>

                <!-- Preview -->
                <div class="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-4">
                    <div v-for="(file, index) in previewFile" :key="index" class="text-center">
                        <div class="relative group">
                            <template v-if="file.type === 'image'">
                                <img :src="file.content"
                                    class="rounded-md object-cover w-full h-20 border border-gray-300" />
                            </template>
                            <template v-else>
                                <div
                                    class="w-full h-20 flex items-center justify-center border border-gray-300 rounded-md bg-gray-100">
                                    <i class="fa-solid fa-file text-2xl"></i>
                                </div>
                            </template>

                            <!-- ปุ่มลบ -->
                            <button @click="removeFile(index)" type="button"
                                class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
                                <i class="fa-solid fa-xmark text-xs"></i>
                            </button>
                        </div>
                        <!-- ชื่อไฟล์ใต้ preview -->
                        <p class="mt-1 text-sm truncate">{{ file.name }}</p>
                    </div>
                </div>
            </div>

            <!-- ปุ่มตกลง -->
            <div class="flex justify-center">
                <button type="submit"
                    class="w-full md:w-auto cursor-pointer px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow transition">
                    ตกลง
                </button>
            </div>

        </form>
    </div>
</template>

<script>
import navbar from "@/components/navbar.vue";

export default {
    name: "isueSubmit",
    components: { navbar },
    data() {
        return {
            form: {
                projectCode: "",
                description: ""
            },
            previewFile: []
        };
    },
    methods: {
        fileToBase64(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = (error) => reject(error);
                reader.readAsDataURL(file);
            });
        },
        async handleFileUpload(event) {
            const files = Array.from(event.target.files);
            for (const file of files) {
                if (file.type.startsWith("image/")) {
                    const base64 = await this.fileToBase64(file);
                    this.previewFile.push({ name: file.name, type: "image", content: base64 });
                } else {
                    this.previewFile.push({ name: file.name, type: "file", content: file });
                }
            }
            event.target.value = ""; // reset input
            console.log("file :", this.previewFile)
        },

        removeFile(index) {
            this.previewFile.splice(index, 1);
        },

        submitForm() {
            console.log("ข้อมูล form:", this.form);
            console.log("รูปภาพ base64:", this.previewImages);
            console.log("ไฟล์ทั่วไป:", this.otherFiles);
            alert("ส่งข้อมูลสำเร็จ!");
            // ส่งข้อมูลขึ้น API ได้ตามต้องการ
        }
    }
};
</script>

<style scoped>
.aspect-square {
    aspect-ratio: 1 / 1;
}
</style>
