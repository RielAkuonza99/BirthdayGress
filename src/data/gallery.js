// 16 slots. Put real photos in public/assets/images/memories/ as photo-01.webp ... photo-16.webp
export const gallery = Array.from({ length: 16 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return { id: i + 1, src: `/assets/images/memories/photo-${n}.webp`, alt: 'A special memory', caption: 'A beautiful day' }
})
