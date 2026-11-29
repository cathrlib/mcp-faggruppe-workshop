# Oppgave 2: MCP vs. skills (6 min)

**Mål:** Forstå forskjellen på en MCP-server og en skill.

En **skill** er en mappe med en `SKILL.md`-fil som inneholder instruksjoner (og eventuelt skript eller maler). Agenten ser navnet og beskrivelsen, og laster inn resten når den trenger det.

## 2a – Uten skill (2 min)

Be agenten:

```
Lag en React-komponent for en primærknapp som heter Knapp.
```

Se på hva den lager: filstruktur, navngivning, styling.

## 2b – Med skill (3 min)

Installer skillen ved å kopiere den inn der verktøyet leter etter skills:

```bash
mkdir -p .claude/skills
cp -r ekstra/komponent-konvensjoner .claude/skills/
```

(Både Claude Code og OpenCode finner skills i `.claude/skills/`.)

Start verktøyet på nytt, og be om det samme igjen. Se om agenten laster inn skillen, og sammenlign resultatet.

## 2c – Diskuter (1 min)

> - Hva ga skillen agenten som den ikke hadde før?
> - Hva ga MCP-serveren i oppgave 1 agenten?
> - Når ville du laget en MCP-server, og når holder det med en skill?

<details>
<summary>Svar</summary>

- **MCP** gir agenten *tilgang* til noe utenfor seg selv: data og handlinger i et annet system.
- **En skill** gir agenten *kunnskap om hvordan* noe skal gjøres: konvensjoner, fremgangsmåter, maler.

De utfyller hverandre. I neste oppgave bruker du begge samtidig.
</details>
