import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 포트폴리오 PDF용 인쇄 페이지만 따로 빌드합니다. 사이트 배포에는 영향이 없습니다.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist-print",
    rollupOptions: { input: "print.html" },
  },
});
