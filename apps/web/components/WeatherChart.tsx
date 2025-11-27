'use client';

import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import * as d3 from 'd3';
import { formatTime12Hour } from '../utils/time-format';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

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

type LineType = 'temp' | 'wind' | 'rain';

interface TooltipData {
  x: number;
  y: number;
  datetime: string;
  value: number;
  label: string;
  color: string;
  lineType: LineType;
}

export function WeatherChart({ data, timeRange }: WeatherChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 400, height: 200 });
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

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
      .call(d3.axisBottom(x).tickFormat((d) => formatTime12Hour(String(d))))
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

    // Draw lines with animation and hover detection
    // Hover detection paths (invisible, wider stroke for easier hovering)
    // Temp (Blue)
    const tempPath = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#0ea5e9')
      .attr('stroke-width', 12) // Wider invisible stroke for easier hovering
      .attr('d', lineTemp)
      .attr('opacity', 0)
      .style('cursor', 'pointer')
      .style('pointer-events', 'stroke');

    // Visible temp line
    const tempPathVisible = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#0ea5e9')
      .attr('stroke-width', 3)
      .attr('d', lineTemp)
      .style('pointer-events', 'none');

    // Wind (Green)
    const windPath = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#22c55e')
      .attr('stroke-width', 12) // Wider invisible stroke for easier hovering
      .attr('d', lineWind)
      .attr('opacity', 0)
      .style('cursor', 'pointer')
      .style('pointer-events', 'stroke');

    // Visible wind line
    const windPathVisible = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#22c55e')
      .attr('stroke-width', 3)
      .attr('d', lineWind)
      .style('pointer-events', 'none');

    // Rain (Red)
    const rainPath = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#ef4444')
      .attr('stroke-width', 12) // Wider invisible stroke for easier hovering
      .attr('d', lineRain)
      .attr('opacity', 0)
      .style('cursor', 'pointer')
      .style('pointer-events', 'stroke');

    // Visible rain line
    const rainPathVisible = g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#ef4444')
      .attr('stroke-width', 3)
      .attr('d', lineRain)
      .style('pointer-events', 'none');

    // Animate the visible lines drawing in
    const visiblePaths = [tempPathVisible, windPathVisible, rainPathVisible];
    
    visiblePaths.forEach((path, index) => {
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

    // Create a vertical line to show the hover position
    const hoverLine = g.append("line")
      .attr("stroke", "#9ca3af")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4,4")
      .attr("opacity", 0)
      .attr("y1", 0)
      .attr("y2", height);

    // Create a single hover circle (will be reused for whichever line is hovered)
    const hoverCircle = g.append("circle")
      .attr("r", 5)
      .attr("stroke", "white")
      .attr("stroke-width", 2)
      .attr("opacity", 0);

    // Helper function to handle hover for a specific line type
    const createHoverHandler = (lineType: LineType, yScale: d3.ScaleLinear<number, number>, color: string, label: string) => {
      return function(event: MouseEvent) {
        const [mouseX] = d3.pointer(event);
        
        // Find the closest data point based on x position
        const xPositions = data.map((d) => x(d.datetime)! + x.bandwidth() / 2);
        const dataIndex = d3.leastIndex(xPositions, (xPos) => Math.abs(xPos - mouseX)) ?? 0;
        const closestData = data[dataIndex];
        
        if (closestData) {
          const xPos = xPositions[dataIndex];
          let value: number;
          let yPos: number;
          
          if (lineType === 'temp') {
            value = closestData.temp;
            yPos = yTemp(value);
          } else if (lineType === 'wind') {
            value = closestData.windSpeed;
            yPos = yWind(value);
          } else {
            value = closestData.rainChance;
            yPos = yRain(value);
          }
          
          // Update hover line
          hoverLine
            .attr("x1", xPos)
            .attr("x2", xPos)
            .attr("opacity", 1);
          
          // Update hover circle
          hoverCircle
            .attr("cx", xPos)
            .attr("cy", yPos)
            .attr("fill", color)
            .attr("opacity", 1);
          
          // Update tooltip
          setTooltip({
            x: margin.left + xPos,
            y: margin.top - 10,
            datetime: closestData.datetime,
            value: value,
            label: label,
            color: color,
            lineType: lineType,
          });
        }
      };
    };

    const createMouseLeaveHandler = () => {
      return function() {
        hoverLine.attr("opacity", 0);
        hoverCircle.attr("opacity", 0);
        setTooltip(null);
      };
    };

    // Attach hover handlers to each line
    tempPath
      .on("mousemove", createHoverHandler('temp', yTemp, '#0ea5e9', 'Temperature'))
      .on("mouseleave", createMouseLeaveHandler());
    
    windPath
      .on("mousemove", createHoverHandler('wind', yWind, '#22c55e', 'Wind Speed'))
      .on("mouseleave", createMouseLeaveHandler());
    
    rainPath
      .on("mousemove", createHoverHandler('rain', yRain, '#ef4444', 'Rain Chance'))
      .on("mouseleave", createMouseLeaveHandler());

  }, [data, timeRange, dimensions]);

  return (
    <TooltipProvider>
      <div ref={containerRef} className="w-full flex justify-center relative">
        {dimensions.width > 0 && (
          <svg 
            ref={svgRef} 
            width={dimensions.width} 
            height={dimensions.height} 
            className="overflow-visible"
          />
        )}
        {tooltip && (
          <Tooltip open={true}>
            <TooltipTrigger asChild>
              <div
                className="absolute pointer-events-none"
                style={{
                  left: `${tooltip.x}px`,
                  top: `${tooltip.y}px`,
                  width: '1px',
                  height: '1px',
                }}
              />
            </TooltipTrigger>
            <TooltipContent
              side="top"
              align="center"
              className="min-w-[140px] p-3 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(150,150,255,0.05) 100%)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              {/* Subtle inner gradient */}
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(130,130,255,0.1) 0%, rgba(180,180,255,0.05) 100%)",
                }}
              />
              <div className="relative z-10">
                <div className="text-xs text-muted-foreground mb-2">{formatTime12Hour(tooltip.datetime)}</div>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full" 
                    style={{ backgroundColor: tooltip.color }}
                  ></div>
                  <span className="text-sm">
                    {tooltip.label}: <span className="font-semibold">
                      {tooltip.value.toFixed(2)}
                      {tooltip.lineType === 'temp' ? '°' : tooltip.lineType === 'wind' ? ' mph' : '%'}
                    </span>
                  </span>
                </div>
              </div>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </TooltipProvider>
  );
}
