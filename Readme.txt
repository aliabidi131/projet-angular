# Diagrammes du projet - Currency Exchange App

Contenu:

- `component-diagram.puml` : diagramme des composants et interactions UI/services
- `service-diagram.puml` : flux de données et stratégie de fallback du service
- `routing-diagram.puml` : schéma simple du routage défini dans `src/app.routes.ts`

Comment rendre les diagrammes

Option 1 — VS Code :
- Installer l'extension **PlantUML** (dejeb) ou **PlantUML extension**.
- Ouvrir un fichier `.puml` et utiliser le preview (Alt+D ou l'icône preview).

Option 2 — Java + PlantUML JAR (PowerShell sous Windows) :

```powershell
# télécharger plantuml.jar depuis https://plantuml.com/download
java -jar path\to\plantuml.jar diagrams\component-diagram.puml
java -jar path\to\plantuml.jar diagrams\service-diagram.puml
java -jar path\to\plantuml.jar diagrams\routing-diagram.puml
```

Option 3 —

```powershell
docker run --rm -v ${PWD}:/workspace plantuml/plantuml -tpng /workspace/diagrams/component-diagram.puml
```

Aperçu rapide (texte)

- Composants principaux: `App` (bootstrap) -> `Navbar`, `Home`, `Login`.
- Service central: `CurrencyExchangeService` appelle `exchangerate.host`, puis `frankfurter.app`, puis `mockRates`.
- Routes: `/` -> `HomeComponent`, `/login` -> `LoginComponent`, `**` -> redirect `/`.

Si vous voulez, je peux :

- Générer les PNG/SVG ici et les ajouter au repo.
- Produire un diagramme d'architecture plus détaillé (déploiement, modules Angular, flux async).
