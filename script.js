let books = [];

fetch("books.csv")
.then(res => res.text())
.then(data => {
  const rows = data.trim().split("\n").slice(1);
  books = rows.map(r => {
    const [도서명, 저자, 출판사, 청구기호] = r.split(",");
    return {도서명, 저자, 출판사, 청구기호};
  });
});

function search() {
  const field = document.getElementById("field").value;
  const keyword = document.getElementById("keyword").value.trim();
  const result = books.filter(b => b[field].includes(keyword));

  const tbody = document.getElementById("result");
  tbody.innerHTML = "";

  result.forEach(b => {
    tbody.innerHTML += `
    <tr>
      <td>${b.도서명}</td>
      <td>${b.저자}</td>
      <td>${b.출판사}</td>
      <td>${b.청구기호}</td>
    </tr>`;
  });
}
