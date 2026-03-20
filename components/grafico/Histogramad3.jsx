import { useEffect, useRef } from "react";
import * as d3 from "d3";
import './Histogramad3.css'

function Histograma({data}) {

  if (!data || data.length === 0) {
    
        return <div className="alert alert-info text-center mt-4">
            No hay histograma generado 
        </div>;
    }

  const ref = useRef();

  useEffect(() => {

    const containerWidth = ref.current.parentElement.clientWidth;
    const width = Math.max(containerWidth, 700);
    const height = 350;

    const margin = { top: 20, right: 20, bottom: 40, left: 50 };

    const svg = d3
      .select(ref.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove();

    // escala X
    const x = d3.scaleLinear()
      .domain([
        d3.min(data, d => d.binStart),
        d3.max(data, d => d.binEnd)
      ])
      .range([margin.left, width - margin.right]);

    // escala Y
    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.freq)])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const ticks = [
        ...data.map(d => d.binStart),
        data[data.length - 1].binEnd
      ];
    // eje X
    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(
        d3.axisBottom(x)
          .tickValues(ticks)
          .tickFormat(d3.format(".4f"))
      );

    // eje Y
    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));

    // tooltip
    const tooltip = d3
      .select("body")
      .append("div")
      .style("position", "absolute")
      .style("background", "#fff")
      .style("padding", "6px 10px")
      .style("border", "1px solid #ccc")
      .style("border-radius", "4px")
      .style("pointer-events", "none")
      .style("opacity", 0);

    // barras
    svg.append("g")
      .selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", d => x(d.binStart))
      .attr("y", d => y(d.freq))
      .attr("width", d => x(d.binEnd) - x(d.binStart))
      .attr("height", d => y(0) - y(d.freq))
      .attr("fill", "#ff2b2b")

      .on("mouseover", (event, d) => {

        tooltip
          .style("opacity", 1)
          .html(`
            <strong>Intervalo:</strong> ${d.binStart} - ${d.binEnd}<br/>
            <strong>Frecuencia:</strong> ${d.freq}
          `);

        d3.select(event.currentTarget)
          .attr("fill", "#ff7373");

      })

      .on("mousemove", (event) => {

        tooltip
          .style("left", event.pageX + 10 + "px")
          .style("top", event.pageY - 20 + "px");

      })

      .on("mouseout", (event) => {

        tooltip.style("opacity", 0);

        d3.select(event.currentTarget)
          .attr("fill", "#ff2b2b");

      });

  }, [data]);

  return <div className="card shadow histogram-container"><svg ref={ref}  /></div>;
}

export default Histograma;