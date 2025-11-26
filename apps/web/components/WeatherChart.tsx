'use client';

import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import * as d3 from 'd3';

interface WeatherChartProps {
  data: {
    datetime: string;
    temp: number;
    humidity: number;
    windSpeed: number;
    rainChance: number;
  }[];
  timeRange: 'morning' | 'afternoon' | 'evening';
}

export function WeatherChart({ data, timeRange }: WeatherChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 400, height: 200 });

  useLayoutEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        if (containerWidth > 0) {
          setDimensions({
            width: containerWidth,
            height: Math.max(200, containerWidth * 0.5) // Maintain aspect ratio
          });
        }
      }
    };

    updateDimensions();
    
    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', updateDimensions);
    
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current || dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 20, bottom: 50, left: 50 };
    const width = dimensions.width - margin.left - margin.right;
    const height = dimensions.height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleBand()
      .rangeRound([0, width])
      .padding(0.1)
      .domain(data.map((d) => d.datetime));

    // Calculate actual data ranges for better scaling
    const tempValues = data.map(d => d.temp);
    const windValues = data.map(d => d.windSpeed);
    const rainValues = data.map(d => d.rainChance);
    
    const tempMin = Math.min(...tempValues);
    const tempMax = Math.max(...tempValues);
    const windMin = Math.min(...windValues);
    const windMax = Math.max(...windValues);
    const rainMin = Math.min(...rainValues);
    const rainMax = Math.max(...rainValues);

    // Scales for different metrics with padding
    const tempPadding = (tempMax - tempMin) * 0.1 || 5;
    const windPadding = (windMax - windMin) * 0.1 || 2;
    const rainPadding = (rainMax - rainMin) * 0.1 || 5;

    const yTemp = d3.scaleLinear()
      .rangeRound([height, 0])
      .domain([Math.max(0, tempMin - tempPadding), Math.min(100, tempMax + tempPadding)]);
    
    const yWind = d3.scaleLinear()
      .rangeRound([height, 0])
      .domain([Math.max(0, windMin - windPadding), Math.min(50, windMax + windPadding)]);
    
    const yRain = d3.scaleLinear()
      .rangeRound([height, 0])
      .domain([Math.max(0, rainMin - rainPadding), Math.min(100, rainMax + rainPadding)]);

    // Unified y-axis scale (0-100) for display purposes
    // This works well since temp and rain are 0-100, and wind is proportionally displayed
    const yAxisScale = d3.scaleLinear()
      .rangeRound([height, 0])
      .domain([0, 100]);

    // Y Axis with labels - show numeric values
    const yAxis = d3.axisLeft(yAxisScale)
      .ticks(5)
      .tickFormat(d => String(d));
    
    g.append('g')
      .call(yAxis)
      .selectAll("text")
      .style("font-size", "10px")
      .style("fill", "#9ca3af");
    
    // Remove domain line and tick lines for y-axis
    g.selectAll(".domain").remove();
    g.selectAll(".tick line").remove();

    // Y Axis Label
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', -35)
      .attr('x', -height / 2)
      .style('text-anchor', 'middle')
      .style('font-size', '11px')
      .style('fill', '#6b7280')
      .text('Value');

    // X Axis
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .style("text-anchor", "middle")
      .attr("dy", "1em")
      .style("font-size", "10px")
      .style("fill", "#9ca3af");

    // X Axis Label
    g.append('text')
      .attr('transform', `translate(${width / 2}, ${height + 40})`)
      .style('text-anchor', 'middle')
      .style('font-size', '11px')
      .style('fill', '#6b7280')
      .text('Time');

    // Line generators
    const lineTemp = d3.line<typeof data[0]>()
      .x((d) => x(d.datetime)! + x.bandwidth() / 2)
      .y((d) => yTemp(d.temp))
      .curve(d3.curveMonotoneX);

    const lineWind = d3.line<typeof data[0]>()
      .x((d) => x(d.datetime)! + x.bandwidth() / 2)
      .y((d) => yWind(d.windSpeed))
      .curve(d3.curveMonotoneX);

    const lineRain = d3.line<typeof data[0]>()
      .x((d) => x(d.datetime)! + x.bandwidth() / 2)
      .y((d) => yRain(d.rainChance))
      .curve(d3.curveMonotoneX);

    // Draw lines with animation
    // Temp (Blue)
    const tempPath = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#0ea5e9') // Sky blue
      .attr('stroke-width', 3)
      .attr('d', lineTemp);

    // Wind (Green)
    const windPath = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#22c55e') // Green
      .attr('stroke-width', 3)
      .attr('d', lineWind);

    // Rain (Red)
    const rainPath = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#ef4444') // Red
      .attr('stroke-width', 3)
      .attr('d', lineRain);

    // Animate the lines drawing in
    const paths = [tempPath, windPath, rainPath];
    
    paths.forEach((path, index) => {
      const totalLength = (path.node() as SVGPathElement)?.getTotalLength() || 0;
      
      // Set up the dash pattern
      path
        .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
        .attr('stroke-dashoffset', totalLength)
        .transition()
        .duration(1500)
        .delay(index * 200) // Stagger the animations
        .ease(d3.easeCubicInOut)
        .attr('stroke-dashoffset', 0);
    });

    // Add horizontal grid lines
    g.append("g")
      .attr("class", "grid")
      .call(d3.axisLeft(yAxisScale)
        .ticks(5)
        .tickSize(-width)
        .tickFormat(() => ""))
      .style("stroke-dasharray", ("3,3"))
      .style("stroke-opacity", 0.1);

  }, [data, timeRange, dimensions]);

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      {dimensions.width > 0 && (
        <svg 
          ref={svgRef} 
          width={dimensions.width} 
          height={dimensions.height} 
          className="overflow-visible"
        />
      )}
    </div>
  );
}
