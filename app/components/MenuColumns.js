// Renders menu "cards" packed into balanced columns.
//
// The CSS `columns` property lets the browser balance by height, which looks
// bad when one card is much taller than the rest (it dumps a big blank gap
// under the tall card). Instead we distribute the cards ourselves: each card
// goes into whichever column is currently shortest, estimated from its row
// count. This keeps the columns roughly equal height with minimal blank space.

export default function MenuColumns({ sections, columns = 2 }) {
  const cols = Array.from({ length: columns }, () => ({ weight: 0, blocks: [] }));

  for (const sec of sections) {
    // Pick the currently shortest column.
    let target = cols[0];
    for (const c of cols) {
      if (c.weight < target.weight) target = c;
    }
    target.blocks.push(sec);
    // +3 for the heading height, +6 more when the card carries a photo, so the
    // columns stay balanced once images are included.
    target.weight += sec.items.length + 3 + (sec.img ? 6 : 0);
  }

  return (
    <div className="menu-cols" data-cols={columns}>
      {cols.map((c, i) => (
        <div className="menu-col" key={i}>
          {c.blocks.map((sec) => (
            <div key={sec.title} className="menu-block">
              {sec.img && (
                <div className="menu-photo">
                  <img src={sec.img} alt={sec.title} loading="lazy" />
                </div>
              )}
              <h3>{sec.title}</h3>
              <ul>
                {sec.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
