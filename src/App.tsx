import { useState } from "react";
import "./App.css";
import { GoogleGenAI } from "@google/genai";

const DATA_TRAINING = ` Ví dụ mô tả phòng khám đa khoa An Bình
Tên phòng khám
Phòng khám Đa khoa An Bình

Giới thiệu chung
Phòng khám Đa khoa An Bình là cơ sở y tế tư nhân uy tín, cung cấp dịch vụ khám chữa bệnh đa dạng với đội ngũ bác sĩ chuyên môn cao và trang thiết bị hiện đại. Phòng khám phục vụ mọi đối tượng khách hàng với phương châm tận tâm, chuyên nghiệp và nhanh chóng.

Các dịch vụ chính
Dịch vụ	Mô tả	Giá (VNĐ)
Khám tổng quát	Khám sức khỏe toàn diện	200,000
Khám tai mũi họng	Khám và điều trị bệnh tai mũi họng	150,000
Khám sản phụ khoa	Khám chuyên khoa sản phụ khoa	300,000
Xét nghiệm máu	Các loại xét nghiệm máu cơ bản	100,000 - 500,000
Siêu âm	Siêu âm tổng quát và chuyên khoa	250,000 - 700,000
Tiêm phòng	Tiêm chủng các loại vacxin	150,000 - 1,000,000
Khám chuyên khoa tim mạch	Khám và tư vấn bệnh tim mạch	350,000

Thời gian khám
Thứ 2 - Thứ 6: 7:30 - 18:00

Thứ 7: 8:00 - 12:00

Chủ nhật & ngày lễ: Nghỉ

Danh sách bác sĩ
Tên bác sĩ	Chuyên khoa	Kinh nghiệm (năm)
BS Nguyễn Văn A	Nội tổng quát	15
BS Trần Thị B	Tai mũi họng	10
BS Lê Văn C	Sản phụ khoa	12
BS Phạm Thị D	Tim mạch	20
BS Hoàng Văn E	Xét nghiệm	8`;

function App() {
  const [value, setValue] = useState("");
  const [answer, setAnswer] = useState("");
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyC6HtYF1MmKpj1EgR1aEXmSSdagzbHdlfY",
  });

  async function main() {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: value,
      config: {
        systemInstruction: DATA_TRAINING,
      },
    });
    console.log(response.text);
    setAnswer(response?.text || "");
  }

  return (
    <div>
      <input type="text" onChange={(e) => setValue(e.target.value)} />
      <button onClick={main}>Get data</button>
      <p>{answer}</p>
    </div>
  );
}

export default App;
