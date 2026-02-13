const tbody = document.querySelector("tbody");

function getData() {
	fetch("../src/data.json")
		.then((response) => response.json())
		.then((data) => {
			console.log(data.data.andijon);
			let count = 1;
			for (const key in data.data.andijon) {
				tbody.innerHTML += `
	                <tr>
						<td>${count++}</td>
						<td>${key}</td>
						<td>${data.data.andijon[key].saharlik}</td>
						<td>${data.data.andijon[key].iftorlik}</td>

					</tr>
`;
			}
		});
}
getData();
