import { IconDefinition } from '../types/icon';

export const COWORKING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'water-dispenser',
    index: 21,
    name: 'Water Dispenser',
    category: 'Mailroom, Pantry & Supplies',
    keywords: ['water cooler', 'dispenser', 'hydration', 'cup stack'],
    fixSummary: 'Normalized stray light-blue water bottle & red/blue tap colors into unified duotone palette and stripped outer square border.',
    primitives: [
      { tag: 'rect', attrs: { x: 24, y: 10, width: 14, height: 15, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 15, x2: 38, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 20, x2: 38, y2: 20 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 25, width: 22, height: 27, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 30, width: 16, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 33, width: 4, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 32, y: 33, width: 4, height: 5, rx: 0.8 }, role: 'accent' },
      // Side cup holder right
      { tag: 'rect', attrs: { x: 42, y: 27, width: 5, height: 11, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'coffee-vending-machine',
    index: 22,
    name: 'Coffee Vending Machine',
    category: 'Mailroom, Pantry & Supplies',
    keywords: ['coffee machine', 'espresso', 'vending', 'breakroom'],
    fixSummary: 'Stripped outer square border and balanced office espresso/vending machine with cup bay and selection buttons.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 42, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 16, width: 15, height: 16, rx: 1.5 }, role: 'surface' },
      // Cup icon inside window
      { tag: 'path', attrs: { d: 'M24 23 H31 V28 A3.5 3.5 0 0 1 24 28 V23 Z' }, role: 'accent' },
      // Keypad right
      { tag: 'rect', attrs: { x: 39, y: 17, width: 6, height: 14, rx: 1 }, role: 'surface' },
      // Dispensing recess bottom
      { tag: 'rect', attrs: { x: 20, y: 36, width: 15, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 41, width: 5, height: 7, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'office-recycling-station',
    index: 23,
    name: 'Office Recycling Station',
    category: 'Mailroom, Pantry & Supplies',
    keywords: ['recycling', 'sorting bins', 'waste', 'sustainability'],
    fixSummary: 'Normalized stray blue & orange-tan bin colors to unified duotone and converted "Paper / Plastics / Waste" text into pure vector bin icons.',
    primitives: [
      // Bin 1 (Paper)
      { tag: 'rect', attrs: { x: 10, y: 20, width: 13, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '11,24 22,24 21,49 12,49' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '16.5,29 20,36 13,36' }, role: 'accent' },
      // Bin 2 (Plastics)
      { tag: 'rect', attrs: { x: 25.5, y: 20, width: 13, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '26.5,24 37.5,24 36.5,49 27.5,49' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,29 35.5,36 28.5,36' }, role: 'accent' },
      // Bin 3 (Waste)
      { tag: 'rect', attrs: { x: 41, y: 20, width: 13, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42,24 53,24 52,49 43,49' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 29, width: 5, height: 8, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'paper-shredder',
    index: 24,
    name: 'Paper Shredder',
    category: 'Mailroom, Pantry & Supplies',
    keywords: ['shredder', 'confidential disposal', 'security', 'strips'],
    fixSummary: 'Removed outer square border and aligned input document, shredder housing, and crisp parallel shredded paper strips.',
    primitives: [
      { tag: 'path', attrs: { d: 'M21 11 H39 L43 15 V23 H21 V11 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 16, x2: 36, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 20, x2: 38, y2: 20 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 14, y: 23, width: 36, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 31, width: 26, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 28, r: 1.5 }, role: 'surface' },
      // Shredded paper strips
      { tag: 'line', attrs: { x1: 22, y1: 37, x2: 22, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 37, x2: 27, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 37, x2: 37, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 37, x2: 42, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'document-scanner',
    index: 25,
    name: 'Document Scanner',
    category: 'Tech, Displays & Room Booking',
    keywords: ['flatbed scanner', 'digitize', 'scan', 'office tech'],
    fixSummary: 'Stripped outer square border and aligned open flatbed lid scanning document sheet with light cone.',
    primitives: [
      { tag: 'polygon', attrs: { points: '17,15 47,15 51,38 13,38' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 19, width: 20, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 38, width: 42, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 42, width: 10, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 44, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'office-supply-cabinet',
    index: 26,
    name: 'Office Supply Cabinet',
    category: 'Mailroom, Pantry & Supplies',
    keywords: ['supply cabinet', 'stationery', 'binders', 'storage'],
    fixSummary: 'Removed outer square border and balanced open double-door stationery cabinet stocked with binders and supply trays.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 13, width: 30, height: 38, rx: 1.5 }, role: 'surface' },
      // Open side doors
      { tag: 'polygon', attrs: { points: '10,16 17,13 17,51 10,48' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '47,13 54,16 54,48 47,51' }, role: 'accent' },
      // Shelves & binders
      { tag: 'line', attrs: { x1: 17, y1: 25, x2: 47, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 38, x2: 47, y2: 38 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 16, width: 12, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 28, width: 4.5, height: 10 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 28, width: 4.5, height: 10 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 41, width: 9, height: 8 }, role: 'accent' },
    ],
  },
  {
    id: 'room-occupancy-sensor',
    index: 27,
    name: 'Room Occupancy Sensor',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['occupancy sensor', 'pir', 'ceiling motion', 'smart office'],
    fixSummary: 'Stripped outer square border and centered ceiling-mounted occupancy dome emitting symmetrical downward detection waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 15, width: 36, height: 5, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 20 H44 L41 31 H23 L20 20 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 25.5, r: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 37 A11 11 0 0 0 40 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M19 42 A16 16 0 0 0 45 42' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M14 47 A22 22 0 0 0 50 47' }, role: 'stroke' },
    ],
  },
  {
    id: 'smart-thermostat',
    index: 28,
    name: 'Smart Thermostat',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['thermostat', 'hvac', 'temperature', 'iot', 'dial'],
    fixSummary: 'Removed outer square border and converted "72°F" font digits into crisp dial gauge arc with central temperature degree mark.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 19 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 14 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 11 }, role: 'accent' },
      // Pure vector temperature gauge indicator
      { tag: 'path', attrs: { d: 'M25 38 A9 9 0 1 1 39 38' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 32, y2: 27 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 2 }, role: 'surface' },
      // Wireless arcs top-right
      { tag: 'path', attrs: { d: 'M46 13 A6 6 0 0 1 52 19' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M48 9 A10 10 0 0 1 56 17' }, role: 'stroke' },
    ],
  },
  {
    id: 'lighting-control-panel',
    index: 29,
    name: 'Lighting Control Panel',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['lighting switch', 'dimmer', 'smart wall panel', 'controls'],
    fixSummary: 'Stripped outer square border and symmetrized 3-zone wall lighting keypad with crisp dimmer & bulb icons.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 44, height: 36, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 18, width: 36, height: 28, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 21, width: 30, height: 22, rx: 1 }, role: 'surface' },
      // 3 control switches
      { tag: 'rect', attrs: { x: 19, y: 31, width: 6, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 31, width: 6, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 31, width: 6, height: 10, rx: 1 }, role: 'accent' },
      // Top icons (dimmer, sun, bulb)
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 25, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 23, x2: 22, y2: 28 }, role: 'stroke' },
    ],
  },
  {
    id: 'indoor-air-quality-monitor',
    index: 30,
    name: 'Indoor Air Quality Monitor',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['iaq', 'air quality', 'co2', 'pm2.5', 'sensor'],
    fixSummary: 'Removed outer border and converted "PM2.5 / CO2" font text into crisp IAQ reading bars below leaf and airflow waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 15, width: 44, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 19, width: 36, height: 26, rx: 1.5 }, role: 'surface' },
      // Leaf left
      { tag: 'path', attrs: { d: 'M18 31 C18 24 24 22 29 22 C29 27 26 32 18 31 Z' }, role: 'accent' },
      // Airflow waves right
      { tag: 'path', attrs: { d: 'M33 24 Q38 22 44 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M33 28 Q39 26 46 28' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M33 32 Q37 30 43 32' }, role: 'stroke' },
      // Vector readout bars bottom
      { tag: 'rect', attrs: { x: 18, y: 36, width: 12, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 36, width: 13, height: 4.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'office-cleaning-trolley',
    index: 31,
    name: 'Office Cleaning Trolley',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['janitorial cart', 'cleaning trolley', 'mop', 'housekeeping'],
    fixSummary: 'Stripped outer square border and aligned wheeled janitorial cart holding broom, spray bottles, bucket, and waste bag.',
    primitives: [
      { tag: 'line', attrs: { x1: 14, y1: 45, x2: 52, y2: 45 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14,20 14,45 36,45 36,20' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 28, x2: 36, y2: 28 }, role: 'stroke' },
      // Broom left
      { tag: 'polygon', attrs: { points: '12,11 21,11 19,16 14,16' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16.5, y1: 16, x2: 16.5, y2: 45 }, role: 'stroke' },
      // Spray bottle & bucket
      { tag: 'rect', attrs: { x: 24, y: 21, width: 8, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 35, width: 11, height: 10, rx: 1 }, role: 'accent' },
      // Waste bag right
      { tag: 'rect', attrs: { x: 36, y: 22, width: 14, height: 21, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 49.5, r: 2.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 49.5, r: 2.8 }, role: 'accent' },
    ],
  },
  {
    id: 'facility-maintenance-request',
    index: 32,
    name: 'Facility Maintenance Request',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['maintenance ticket', 'work order', 'wrench', 'mobile app'],
    fixSummary: 'Removed outer square border and converted "MAINTENANCE" button text into clean request action bar beneath gear-and-wrench emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 10, width: 28, height: 44, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 15, width: 22, height: 34, rx: 1.5 }, role: 'surface' },
      // Gear + wrench center
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 23, x2: 36, y2: 31 }, role: 'stroke' },
      // Vector action button bar
      { tag: 'rect', attrs: { x: 24, y: 39, width: 16, height: 5.5, rx: 1.2 }, role: 'accent' },
    ],
  },
  {
    id: 'building-access-card',
    index: 33,
    name: 'Building Access Card',
    category: 'Access, Security & Wayfinding',
    keywords: ['keycard', 'lanyard', 'rfid badge', 'building pass'],
    fixSummary: 'Stripped outer square border and centered lanyard strap holding RFID keycard with portrait and contactless wave arcs.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 27 V21 A10 10 0 0 1 44 21 V40 A10 10 0 0 1 34 50' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10, y: 30, width: 28, height: 19, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 34, width: 8, height: 9, rx: 1 }, role: 'accent' },
      // Contactless arcs
      { tag: 'path', attrs: { d: 'M29 36 A5 5 0 0 1 29 42' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 34 A8 8 0 0 1 32 44' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 46, x2: 24, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'visitor-badge-printer',
    index: 34,
    name: 'Visitor Badge Printer',
    category: 'Access, Security & Wayfinding',
    keywords: ['badge printer', 'label printer', 'visitor pass', 'thermal'],
    fixSummary: 'Removed outer border and converted "VISITOR" printed card text into clean badge profile lines exiting compact printer.',
    primitives: [
      { tag: 'polygon', attrs: { points: '17,22 33,13 51,21 51,37 33,47 17,39' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '25,18 39,18 39,24 25,24' }, role: 'surface' },
      // Dispensed badge front
      { tag: 'polygon', attrs: { points: '14,35 28,39 24,52 10,48' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 23, y2: 44.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 46, x2: 21, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'office-evacuation-map',
    index: 35,
    name: 'Office Evacuation Map',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['evacuation plan', 'emergency exit', 'floorplan', 'safety'],
    fixSummary: 'Normalized stray green/red emergency badge colors into unified duotone, removed "YOU ARE HERE / EXIT" text, and sharpened floorplan escape route.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 44, height: 36, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 18, width: 36, height: 28, rx: 1 }, role: 'surface' },
      // Floorplan walls
      { tag: 'polyline', attrs: { points: '24,18 24,29 14,29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38,18 38,31 50,31' }, role: 'stroke' },
      // Dashed escape path
      { tag: 'path', attrs: { d: 'M19 37 H32 V39 H42', 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      // Exit doorway emblem bottom-right
      { tag: 'rect', attrs: { x: 39, y: 37, width: 9, height: 7, rx: 1 }, role: 'accent' },
      // Exit marker top-left
      { tag: 'rect', attrs: { x: 16, y: 20, width: 6, height: 6, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'meeting-room-display',
    index: 36,
    name: 'Meeting Room Display',
    category: 'Tech, Displays & Room Booking',
    keywords: ['room display', 'schedule screen', 'availability', 'calendar'],
    fixSummary: 'Normalized stray red/green status tiles into unified duotone palette, stripped outer border, and converted "SCHEDULE" header into clean bar.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 14, width: 42, height: 36, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 17, width: 36, height: 30, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 20, width: 17, height: 4, rx: 0.8 }, role: 'accent' },
      // Schedule rows left
      { tag: 'rect', attrs: { x: 17, y: 27, width: 4, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 29, x2: 34, y2: 29 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 33, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 35, x2: 34, y2: 35 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 39, width: 4, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 41, x2: 34, y2: 41 }, role: 'stroke' },
      // Dual room status tiles right
      { tag: 'rect', attrs: { x: 37, y: 20, width: 10, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 33, width: 10, height: 11, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'shared-equipment-booking-tablet',
    index: 37,
    name: 'Shared Equipment Booking Tablet',
    category: 'Tech, Displays & Room Booking',
    keywords: ['equipment booking', 'av gear', 'camera', 'tablet', 'checkout'],
    fixSummary: 'Removed outer square border and aligned booking tablet displaying camera asset card and verified calendar slot.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 16, width: 44, height: 32, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 20, width: 34, height: 24, rx: 1.5 }, role: 'surface' },
      // Camera icon left
      { tag: 'rect', attrs: { x: 17, y: 26, width: 15, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24.5, cy: 32, r: 3.5 }, role: 'surface' },
      // Calendar check right
      { tag: 'rect', attrs: { x: 35, y: 24, width: 10, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37.5 31 L39.5 33 L42.5 29' }, role: 'stroke' },
    ],
  },
  {
    id: 'office-key-cabinet',
    index: 38,
    name: 'Office Key Cabinet',
    category: 'Access, Security & Wayfinding',
    keywords: ['key cabinet', 'key box', 'facility keys', 'security'],
    fixSummary: 'Stripped outer square border and aligned open wall key cabinet holding 2 rows of tagged facility keys.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 13, width: 32, height: 38, rx: 1.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '44,13 53,17 53,48 44,51' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 21, x2: 42, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 35, x2: 42, y2: 35 }, role: 'stroke' },
      // Top row 3 keys
      { tag: 'circle', attrs: { cx: 19, cy: 25, r: 2.2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 19, y1: 27.2, x2: 19, y2: 31 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 28, cy: 25, r: 2.2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 27.2, x2: 28, y2: 31 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 25, r: 2.2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 37, y1: 27.2, x2: 37, y2: 31 }, role: 'stroke' },
      // Bottom row 3 keys
      { tag: 'circle', attrs: { cx: 19, cy: 39, r: 2.2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 19, y1: 41.2, x2: 19, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 28, cy: 39, r: 2.2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 41.2, x2: 28, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 39, r: 2.2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 37, y1: 41.2, x2: 37, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'workplace-signage',
    index: 39,
    name: 'Workplace Signage',
    category: 'Access, Security & Wayfinding',
    keywords: ['wayfinding', 'signpost', 'directional sign', 'office navigation'],
    fixSummary: 'Normalized warm signpost tint to unified duotone and converted "CONFERENCE / RESTROOM" text into crisp dual directional signblades.',
    primitives: [
      { tag: 'rect', attrs: { x: 29.5, y: 12, width: 5, height: 40, rx: 1 }, role: 'surface' },
      // Right-pointing top signblade
      { tag: 'polygon', attrs: { points: '18,16 44,16 49,20.5 44,25 18,25' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 20.5, x2: 40, y2: 20.5 }, role: 'stroke' },
      // Left-pointing lower signblade
      { tag: 'polygon', attrs: { points: '46,30 20,30 15,34.5 20,39 46,39' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 34.5, x2: 42, y2: 34.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'facility-inspection-clipboard',
    index: 40,
    name: 'Facility Inspection Clipboard',
    category: 'Sensors, Climate & Maintenance',
    keywords: ['facility inspection', 'audit', 'clipboard', 'checked', 'verified'],
    fixSummary: 'Stripped outer square border and converted "INSPECTED" stamp text into crisp header plaque above check rows, pen left, and verified circle.',
    primitives: [
      { tag: 'rect', attrs: { x: 21, y: 13, width: 29, height: 39, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 17, width: 23, height: 31, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 10, width: 11, height: 5, rx: 1.2 }, role: 'surface' },
      // Vector INSPECTED header plaque
      { tag: 'rect', attrs: { x: 27, y: 20, width: 17, height: 4.5, rx: 0.8 }, role: 'accent' },
      // Check rows
      { tag: 'rect', attrs: { x: 26, y: 27, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 29.2, x2: 44, y2: 29.2 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 34, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 36.2, x2: 44, y2: 36.2 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 41, width: 4.5, height: 4.5, rx: 0.6 }, role: 'surface' },
      // Vertical pen left
      { tag: 'path', attrs: { d: 'M12 18 H16 V44 L14 49 L12 44 V18 Z' }, role: 'surface' },
      // Verified circle bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 44, r: 7.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M42 44 L44 46 L48.5 41.5' }, role: 'stroke' },
    ],
  },
];
