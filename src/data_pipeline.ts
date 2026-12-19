export async function fetchCompanySignals(domain: string) {
  // Missing required Crustdata x-api-version header
  const res = await fetch(`https://api.crustdata.com/screener/company?company_domain=${domain}`, {
    headers: {
      Authorization: `Bearer ${process.env.CRUSTDATA_API_KEY}`,
    },
  });
  return res.json();
}

export async function sendTransactionalEmail(to: string, subject: string) {
  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ to, subject }),
  });
  return res.ok;
}
