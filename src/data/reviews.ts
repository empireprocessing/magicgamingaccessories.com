import type { Review } from './products';

export const reviewsBySlug: Record<string, Review[]> = {
  'product-1': [
    { name: 'Tyler M.', rating: 5, date: 'March 16, 2025', title: 'Desk finally looks clean', body: 'Stuck it under the right side of my desk and my headset just disappears off the surface now. The aluminum feels way more premium than the price. Adhesive held my heavy Arctis no problem.' },
    { name: 'Jordan K.', rating: 5, date: 'February 9, 2025', title: 'Perfect cable management', body: 'The little cable channel is the part nobody talks about but it makes a huge difference. No more wire draped across my mousepad. Black version blends right in under the desk.' },
    { name: 'Sam R.', rating: 4, date: 'January 22, 2025', title: 'Solid little mount', body: 'Used the clamp instead of the adhesive since my desk is thick. Rock solid. Wish the arm was a touch longer but it holds my headset fine.' },
  ],
  'product-2': [
    { name: 'Marcus D.', rating: 5, date: 'April 7, 2025', title: 'Centerpiece of my setup', body: 'The RGB base is gorgeous on stream and the touch control to cycle modes is so handy. But the real win is the USB hub — I plug my mouse dongle and charging cable straight into the base. One cable to the PC, done.' },
    { name: 'Ava L.', rating: 5, date: 'March 25, 2025', title: 'Heavy base, no wobble', body: 'I expected a flimsy plastic stand for the price but the base is genuinely weighted and doesn’t budge when I grab my headset. The white version with the RGB glow looks unreal at night.' },
    { name: 'Diego F.', rating: 5, date: 'February 18, 2025', title: 'USB hub sold me', body: 'Bought it for the hub honestly and the RGB is a bonus. Three ports right at desk level saved me from reaching behind my tower constantly. Headset cradle fits my big over-ears perfectly.' },
    { name: 'Priya S.', rating: 4, date: 'February 1, 2025', title: 'Great value', body: 'Looks way more expensive than it is. The RGB modes are vivid. Only note is the USB ports are 2.0 so don’t expect fast data, but for charging and dongles it’s perfect.' },
  ],
  'product-3': [
    { name: 'Cody W.', rating: 5, date: 'April 3, 2025', title: 'No more dead controllers', body: 'Got the PlayStation version and both DualSense controllers just drop on and charge. The red-to-green light means I never grab a dead one before a session. Clean look under the TV too.' },
    { name: 'Hannah B.', rating: 5, date: 'March 11, 2025', title: 'Magnetic contacts are slick', body: 'Way better than fiddling with USB cables every night. They snap into place and start charging instantly. The Xbox battery adapters that came with it work great.' },
    { name: 'Liam T.', rating: 4, date: 'January 28, 2025', title: 'Does exactly what it says', body: 'Charges two controllers, lights tell you the status, looks tidy. Cable is USB-C which is nice. Would love if it came with a wall plug but any phone charger works.' },
  ],
  'product-4': [
    { name: 'Nathan P.', rating: 5, date: 'April 14, 2025', title: 'My whole desk glows now', body: 'The XXL covers my entire desk and the RGB edge ties my keyboard, mouse and stand all together. 14 modes is honestly more than I’ll use but the breathing mode is sick. Mouse glides perfectly.' },
    { name: 'Sofia M.', rating: 5, date: 'March 20, 2025', title: 'Smooth surface, grippy base', body: 'Tracking is flawless even on high DPI and the rubber base does not move at all during clutch moments. Spilled some soda and it wiped right off the micro-weave.' },
    { name: 'Owen R.', rating: 5, date: 'February 22, 2025', title: 'Worth it for the size alone', body: 'Got the 35" XXL and it’s massive — full keyboard and a huge mouse area. The LED edge is brighter than I expected and USB powered so no extra plug needed.' },
    { name: 'Zoe H.', rating: 4, date: 'January 31, 2025', title: 'Great mat, easy install', body: 'Plugged in the USB, picked a mode, done. Surface is smooth and the stitching on the edge is clean. The light controller is in-line on the cable which is convenient.' },
  ],
};
