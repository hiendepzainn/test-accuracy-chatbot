import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";
var i = 0;

const randomString = () => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return result;
};

const question = [
  "Máy sony A73 giá bao nhiêu",
  "So sánh ISO của A7S2 và 5D3",
  "Mua máy ảnh có giúp nhiều trong việc gây ấn tượng với các bạn nữ không",
  "Có những loại cảm biến nào?",
  "Mirrorless và DSLR khác nhau thế nào?",
];

const expectedAnswer = [
  "sony A73 35 triệu nhé",
  "ISO A7S2 tốt hơn nhiều",
  "Tất nhiên rồi",
  "APS-C và fullframe nhé",
  "Nhẹ hơn và nặng hơn, hiện đại hơn và truyền thống hơn",
];

// hàm tạo câu trả lời từ 1 câu hỏi
const getAnswerFrom = async (question) => {
  const result = await fetch("http://127.0.0.1:8000/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      session_id: randomString(),
      message: question,
    }),
  });

  const response = await result.json();
  i++;
  console.log(`xong task ${i}`);
  return marked.parse(response.answer);
  // return response.answer;
};

var chatbotAnswer;

// tạo mảng câu trả lời từ mảng câu hỏi
const createAnswer = async () => {
  chatbotAnswer = await Promise.all(
    question.map((item) => getAnswerFrom(item)),
  );
};

// append nội dung 3 mảng vào 3 cột
const appendContent = () => {
  // Lấy tbody
  const tableBody = document.querySelector("#dataTable tbody");

  // Kiểm tra độ dài mảng
  const maxLength = Math.max(
    question.length,
    chatbotAnswer.length,
    expectedAnswer.length,
  );

  // Render bảng
  for (let i = 0; i < maxLength; i++) {
    const row = document.createElement("tr");

    const questionCell = document.createElement("td");
    const answerCell = document.createElement("td");
    const expectedCell = document.createElement("td");

    questionCell.textContent = question[i] || "";

    // vì là HTML string nên dùng innerHTML
    answerCell.innerHTML = chatbotAnswer[i] || "";

    expectedCell.textContent = expectedAnswer[i] || "";

    row.appendChild(questionCell);
    row.appendChild(answerCell);
    row.appendChild(expectedCell);

    tableBody.appendChild(row);
  }
};

// --------------------MAIN------------------

const main = async () => {
  await createAnswer();
  console.log(chatbotAnswer);
  appendContent();
};

main();
