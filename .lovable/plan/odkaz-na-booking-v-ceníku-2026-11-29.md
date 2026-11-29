# Odkaz na Booking v ceníku

Pod tři cenové karty v sekci „Ceník" přidat jedno výrazné tlačítko „Rezervovat na Booking.com", které otevře https://www.booking.com/Share-XuddQVE v nové záložce.

- Jedno tlačítko, vycentrované pod cenami, v barvě webu (měděná), žádný další text.
- Otevírá se v nové záložce, aby návštěvník neztratil stránku.

## Technické detaily
- `src/routes/index.tsx`, sekce Ceník: přidat `<a href=... target="_blank" rel="noopener noreferrer">` stylovaný tokeny `bg-primary text-primary-foreground`.
