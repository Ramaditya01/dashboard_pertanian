const margin = { top: 20, right: 20, bottom: 40, left: 50 };
const width = 400 - margin.left - margin.right;
const height = 300 - margin.top - margin.bottom;

function createSVG(selector) {
    return d3.select(selector)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);
}

fetch('/api/produksi')
.then(res => res.json())
.then(data => {

    const produksiWilayah = d3.rollups(
    data,
    v => d3.sum(v, d => d.produksi_ton),
    d => d.nama_wilayah
);

console.log("DATA API:", data);
console.log("CEK TABEL:", d3.select("#tabel-produksi").node());
console.log("CEK TBODY:", d3.select("#tabel-produksi tbody").node());


const tbody = d3.select("#tabel-produksi tbody");

// bersihkan dulu (penting kalau reload)
tbody.html("");

data.forEach((d, i) => {
    const row = tbody.append("tr");

    row.append("td").text(i + 1);
    row.append("td").text(d.nama_wilayah);
    row.append("td").text(d.tahun);
    row.append("td").text(d.luas_panen);
    row.append("td").text(d.produksi_ton);
});



const svg1 = createSVG("#chart1");

const x1 = d3.scaleBand()
    .domain(produksiWilayah.map(d => d[0]))
    .range([0, width])
    .padding(0.2);

const y1 = d3.scaleLinear()
    .domain([0, d3.max(produksiWilayah, d => d[1])])
    .range([height, 0]);

svg1.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x1));

svg1.append("g")
    .call(d3.axisLeft(y1));

svg1.selectAll("rect")
    .data(produksiWilayah)
    .enter()
    .append("rect")
    .attr("x", d => x1(d[0]))
    .attr("y", d => y1(d[1]))
    .attr("width", x1.bandwidth())
    .attr("height", d => height - y1(d[1]))
    .attr("fill", "green");

    const produksiTahun = d3.rollups(
    data,
    v => d3.sum(v, d => d.produksi_ton),
    d => d.tahun
).sort((a,b) => a[0] - b[0]);

const svg2 = createSVG("#chart2");

const x2 = d3.scaleLinear()
    .domain(d3.extent(produksiTahun, d => d[0]))
    .range([0, width]);

const y2 = d3.scaleLinear()
    .domain([0, d3.max(produksiTahun, d => d[1])])
    .range([height, 0]);

const line = d3.line()
    .x(d => x2(d[0]))
    .y(d => y2(d[1]));

svg2.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x2).tickFormat(d3.format("d")));

svg2.append("g")
    .call(d3.axisLeft(y2));

svg2.append("path")
    .datum(produksiTahun)
    .attr("fill", "none")
    .attr("stroke", "steelblue")
    .attr("stroke-width", 2)
    .attr("d", line);

    const pie = d3.pie().value(d => d[1]);
const arc = d3.arc().innerRadius(0).outerRadius(120);

const svg3 = d3.select("#chart3")
    .append("svg")
    .attr("width", 300)
    .attr("height", 300)
    .append("g")
    .attr("transform", "translate(150,150)");

svg3.selectAll("path")
    .data(pie(produksiWilayah))
    .enter()
    .append("path")
    .attr("d", arc)
    .attr("fill", (d,i) => d3.schemeSet2[i])
    .attr("stroke", "white");

const luasWilayah = d3.rollups(
    data,
    v => d3.sum(v, d => d.luas_panen),
    d => d.nama_wilayah
);

const svg4 = createSVG("#chart4");

const x4 = d3.scaleBand()
    .domain(luasWilayah.map(d => d[0]))
    .range([0, width])
    .padding(0.2);

const y4 = d3.scaleLinear()
    .domain([0, d3.max(luasWilayah, d => d[1])])
    .range([height, 0]);

svg4.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x4));

svg4.append("g")
    .call(d3.axisLeft(y4));

svg4.selectAll("rect")
    .data(luasWilayah)
    .enter()
    .append("rect")
    .attr("x", d => x4(d[0]))
    .attr("y", d => y4(d[1]))
    .attr("width", x4.bandwidth())
    .attr("height", d => height - y4(d[1]))
    .attr("fill", "orange");

const svg5 = createSVG("#chart5");

const x5 = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.luas_panen)])
    .range([0, width]);

const y5 = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.produksi_ton)])
    .range([height, 0]);

svg5.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x5));

svg5.append("g")
    .call(d3.axisLeft(y5));

svg5.selectAll("circle")
    .data(data)
    .enter()
    .append("circle")
    .attr("cx", d => x5(d.luas_panen))
    .attr("cy", d => y5(d.produksi_ton))
    .attr("r", 5)
    .attr("fill", "red");

   
const svg6 = createSVG("#chart6");

const x6 = d3.scaleLinear()
    .domain(d3.extent(produksiTahun, d => d[0]))
    .range([0, width]);

const y6 = d3.scaleLinear()
    .domain([0, d3.max(produksiTahun, d => d[1])])
    .range([height, 0]);

svg6.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x6).ticks(5).tickFormat(d3.format("d")));

svg6.append("g")
    .call(d3.axisLeft(y6));

const area = d3.area()
    .x(d => x6(d[0]))
    .y0(height)
    .y1(d => y6(d[1]));

svg6.append("path")
    .datum(produksiTahun)
    .attr("fill", "lightgreen")
    .attr("stroke", "green")
    .attr("stroke-width", 2)
    .attr("d", area);

    });
