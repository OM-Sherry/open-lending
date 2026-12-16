export const offsetVsRedraw = {
  slug: 'offset-vs-redraw',
  date: '2025-03-03',
  image: '/images/services/loan.png',
  en: {
    title: "Offset Account vs. Redraw Facility",
    summary: "Where should you keep spare cash? Compare interest savings, access to money and the implications of renting out your home later.",
    body: (
      <>
        <h2>Which feature saves you more on your home loan?</h2>
        <p>Suppose you owe $500,000 and have $30,000 in savings. With a full offset account, the lender can calculate interest on $470,000 while your loan balance stays at $500,000. Paying the same $30,000 directly into the loan reduces the balance to $470,000.</p>
        <p>With the same rate, timing and fees, the initial interest savings can be similar. The difference becomes clearer when you need the money back.</p>
        <h3>What is an offset account?</h3>
        <p>An <strong>offset account</strong> is a separate transaction account linked to your loan. You can deposit your salary and savings, pay bills and usually access funds by card or transfer. Check whether your lender offsets the entire balance or only a percentage.</p>
        <h3>What is a redraw facility?</h3>
        <p>A <strong>redraw facility</strong> lets you access eligible extra repayments you have made on your loan. Your lender sets the amount available and may impose limits, processing times or fees. Redrawing increases your outstanding loan balance.</p>
        <h2>Offset and redraw compared</h2>
        <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
          <table style={{ width: '100%', textAlign: 'left', fontSize: '0.95rem', lineHeight: 1.5 }}>
            <thead><tr><th scope="col">Feature</th><th scope="col">Offset account</th><th scope="col">Redraw facility</th></tr></thead>
            <tbody>
              {[
                ['Account type', 'Separate transaction account', 'Feature of the loan'],
                ['Access', 'Usually by card or transfer', 'Subject to redraw rules and minimums'],
                ['Interest', 'Offsets some or all of the linked balance', 'Extra repayments reduce principal'],
                ['Flexibility', 'Can be used for everyday spending', 'Available amount and timing can vary'],
                ['Tax considerations', 'Withdrawals use your own savings', 'The purpose of redrawn funds can affect deductions'],
              ].map(([feature, offset, redraw]) => (
                <tr key={feature} style={{ borderTop: '1px solid var(--border)', verticalAlign: 'top' }}>
                  <th scope="row" style={{ paddingBlock: '0.75rem' }}>{feature}</th>
                  <td style={{ padding: '0.75rem' }}>{offset}</td>
                  <td style={{ paddingBlock: '0.75rem' }}>{redraw}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>Which one fits your plans?</h3>
        <p>An offset may suit you if you use savings regularly or need quick access to emergency funds. Check whether an account fee or higher loan rate would outweigh the benefit of your typical daily balance.</p>
        <p>Redraw may suit you if you want spare money to go straight towards the loan and can work with the lender’s access rules. Check the limits on extra repayments if your rate is fixed.</p>
        <h3>If you might rent out your home later</h3>
        <p>Keep records of how you use any redrawn funds. Using a redraw for private spending can complicate interest deductions if the home later becomes a rental. Ask a registered tax agent about your plans before moving money between accounts.</p>
        <p>Visit <a href="https://openmortgage.au/">openmortgage.au</a> for more details.</p>
      </>
    ),
  },
}
