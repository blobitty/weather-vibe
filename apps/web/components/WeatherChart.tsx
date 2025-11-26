'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface WeatherChartProps {
  data: {
    datetime: string;
    temp: number;
    humidity: number;
  }[];
}

export function WeatherChart({ data }: WeatherChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = 400 - margin.left - margin.right;
    const height = 200 - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleBand()
      .rangeRound([0, width])
      .padding(0.1)
      .domain(data.map((d) => d.datetime));

    const y = d3
      .scaleLinear()
      .rangeRound([height, 0])
      .domain([0, d3.max(data, (d) => d.temp) || 100]);

    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).tickValues([])); // Hide x-axis labels for cleaner look

    g.append('g').call(d3.axisLeft(y));

    // Temperature Line
    const line = d3
      .line<{ datetime: string; temp: number }>()
      .x((d) => x(d.datetime)! + x.bandwidth() / 2)
      .y((d) => y(d.temp))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#ffab00')
      .attr('stroke-width', 3)
      .attr('d', line);

    // Add dots
    g.selectAll('.dot')
      .data(data)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', (d) => x(d.datetime)! + x.bandwidth() / 2)
      .attr('cy', (d) => y(d.temp))
      .attr('r', 4)
      .attr('fill', '#ffab00');

  }, [data]);

  return <svg ref={svgRef} width={400} height={200} className="w-full h-auto" />;
}
