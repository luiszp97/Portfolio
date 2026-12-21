// Synthetic people for the demos. Domains use the reserved ".example" TLD.
export const users = [
  { id: 9001, username: 'mara.ellison', first_name: 'Mara', last_name: 'Ellison', full_name: 'Mara Ellison', email: 'mara@alderfinch.example', is_active: true, picture: null, inbox_user: true, sales_user: true, online_status: 'online', is_inbox_user: true, sales_status: 1, inbox_status: 1, vacations: false, url: '', can_access_new_clientify: true, phone: '', whatsapp_number: null, role: 'Admin', role_id: 1, position: null, is_partner: false, is_partner_admin: false, country: 'ES', chat_internal_user: true },
  { id: 9002, username: 'noah.whitfield', first_name: 'Noah', last_name: 'Whitfield', full_name: 'Noah Whitfield', email: 'noah@alderfinch.example', is_active: true, picture: null, inbox_user: true, sales_user: true, online_status: 'offline', is_inbox_user: true, sales_status: 1, inbox_status: 1, vacations: false, url: '', can_access_new_clientify: true, phone: '', whatsapp_number: null, role: 'Sales', role_id: 2, position: null, is_partner: false, is_partner_admin: false, country: 'ES', chat_internal_user: true },
];
const contact = (id, first, last, domain) => ({ url: '', id, first_name: first, last_name: last, full_name: `${first} ${last}`, company: null, emails: [{ id: id * 10, type: 1, email: `${first.toLowerCase()}@${domain}`, is_hard_bounce: false, double_optin: false }], phones: [], country: 'ES', deals_count: 0, budgets_count: 0 });
export const contacts = [
  contact(8001, 'Dana', 'Whitaker', 'marlowe.example'),
  contact(8002, 'Jonas', 'Alder', 'alderfinch.example'),
  contact(8003, 'Iris', 'Okafor', 'marlowe.example'),
];
export const page = (results) => ({ count: results.length, next: null, previous: null, results });
