'use client';

import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { LightGlassContainer } from './LightGlassContainer';
import { Button } from '@/components/ui/button';

type DataType = 'Humidity' | 'UV index' | 'Rainfall' | 'Pressure';

interface OverviewSectionProps {
  data: {
    datetime: string;
    humidity: number;
    uvIndex?: number;
    rainfall?: number;
    pressure?: number;
  }[];
}

export function OverviewSection({ data }: OverviewSectionProps) {
  const [selectedType, setSelectedType] = useState<DataType>('Humidity');
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 20, bottom: 40, left: 50 };
    const width = 600 - margin.left - margin.right;
    const height = 200 - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Get values based on selected type
    const getValue = (d: typeof data[0]) => {
      switch (selectedType) {
        case 'Humidity':
          return d.humidity;
        case 'UV index':
          return d.uvIndex || 0;
        case 'Rainfall':
          return d.rainfall || 0;
        case 'Pressure':
          return d.pressure || 0;
        default:
          return d.humidity;
      }
    };

    const values = data.map(getValue);
    const maxValue = Math.max(...values, 100);
    const minValue = Math.min(...values, 0);

    // Month abbreviations
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthLabels = data.map((d, i) => {
      const date = new Date(d.datetime);
      return months[date.getMonth()];
    });

    const x = d3
      .scaleBand()
      .rangeRound([0, width])
      .domain(monthLabels);

    const y = d3
      .scaleLinear()
      .rangeRound([height, 0])
      .domain([minValue, maxValue]);

    // X-axis
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll('text')
      .attr('fill', '#9CA3AF')
      .style('font-size', '12px');

    // Y-axis
    g.append('g')
      .call(d3.axisLeft(y).ticks(5))
      .selectAll('text')
      .attr('fill', '#9CA3AF')
      .style('font-size', '12px');

    // Line generator
    const line = d3
      .line<{ datetime: string; value: number }>()
      .x((d, i) => x(monthLabels[i])! + x.bandwidth() / 2)
      .y((d) => y(d.value))
      .curve(d3.curveMonotoneX);

    // Area generator
    const area = d3
      .area<{ datetime: string; value: number }>()
      .x((d, i) => x(monthLabels[i])! + x.bandwidth() / 2)
      .y0(height)
      .y1((d) => y(d.value))
      .curve(d3.curveMonotoneX);

    const chartData = data.map((d) => ({
      datetime: d.datetime,
      value: getValue(d),
    }));

    // Add area
    g.append('path')
      .datum(chartData)
      .attr('fill', 'rgba(59, 130, 246, 0.2)')
      .attr('d', area);

    // Add line
    g.append('path')
      .datum(chartData)
      .attr('fill', 'none')
      .attr('stroke', '#3B82F6')
      .attr('stroke-width', 2)
      .attr('d', line);

    // Add dots
    g.selectAll('.dot')
      .data(chartData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', (d, i) => x(monthLabels[i])! + x.bandwidth() / 2)
      .attr('cy', (d) => y(d.value))
      .attr('r', 3)
      .attr('fill', '#3B82F6');

    // Add average label
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const maxIndex = values.indexOf(Math.max(...values));
    g.append('text')
      .attr('x', x(monthLabels[maxIndex])! + x.bandwidth() / 2)
      .attr('y', y(avg) - 10)
      .attr('fill', '#9CA3AF')
      .style('font-size', '12px')
      .text(`Average ${Math.round(avg)}%`);

  }, [data, selectedType]);

  return (
    <LightGlassContainer className="rounded-3xl" contentClassName="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-white">Overview</h2>
        <div className="flex flex-wrap gap-2 bg-black/20 p-1 rounded-xl">
          {(['Humidity', 'UV index', 'Rainfall', 'Pressure'] as DataType[]).map((type) => (
            <Button
              key={type}
              onClick={() => setSelectedType(type)}
              variant={selectedType === type ? 'default' : 'ghost'}
              size="sm"
              className={`${
                selectedType === type
                  ? 'bg-white text-gray-900 shadow-lg hover:bg-white/90'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {type}
            </Button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto -mx-2 px-2">
        <svg ref={svgRef} width={600} height={200} className="w-full h-auto min-w-[500px]" />
      </div>
    </LightGlassContainer>
  );
}

