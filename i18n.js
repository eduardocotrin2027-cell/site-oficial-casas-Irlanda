/**
 * CasaIrlanda - Sistema de internacionalização (i18n)
 * Idiomas suportados: en (padrão), pt, es, fr, de, it, pl
 */

const I18N = {
    // Configuração
    defaultLang: 'en',
    supportedLangs: ['en', 'pt', 'es', 'fr', 'de', 'it', 'pl'],
    langNames: {
        en: 'English',
        pt: 'Português',
        es: 'Español',
        fr: 'Français',
        de: 'Deutsch',
        it: 'Italiano',
        pl: 'Polski'
    },
    langFlags: {
        en: '🇬🇧',
        pt: '🇵🇹',
        es: '🇪🇸',
        fr: '🇫🇷',
        de: '🇩🇪',
        it: '🇮🇹',
        pl: '🇵🇱'
    },

    // Estado
    currentLang: 'en',

    // Traduções completas
    translations: {
        en: {
            // Navbar
            nav_search: 'Search',
            nav_how: 'How it works',
            nav_trust: 'Why trust us',
            nav_report: 'Report - €9.90',

            // Hero
            hero_badge: 'Official Property Price Register (PSRA) data',
            hero_title: 'What\'s the <strong>real price</strong> <br>of that property?',
            hero_sub: 'Check the official residential sales history in Ireland since 2010. No signup, no surprises. Government data, presented with clarity.',
            search_placeholder: 'Address, city or Eircode (e.g., D24Y161)',
            search_btn: 'Search price',
            hint_d24: 'D24Y161',
            hint_dublin: 'Dublin 24',
            hint_bally: 'Ballycullen',
            hint_galway: 'Galway',

            // Stats
            stat_sales: 'sales recorded',
            stat_since: 'data since',
            stat_counties: 'counties',

            // Trust section
            trust_title: 'Why thousands trust official data',
            trust_sub: 'The Property Price Register is maintained by the Irish government (PSRA). Every recorded sale is a fact, not an estimate.',
            trust_official_title: 'Official source',
            trust_official_desc: 'Data direct from Ireland\'s Property Price Register. No middlemen, no agent bias.',
            trust_history_title: 'Complete history',
            trust_history_desc: 'Over 810,000 residential sales recorded since 2010, across all 26 counties.',
            trust_ireland_title: 'Ireland focused',
            trust_ireland_desc: 'Specific data for the Irish property market, not generic European data.',
            trust_nosignup_title: 'No signup required',
            trust_nosignup_desc: 'Search freely. We don\'t require email, phone, or card to see prices.',

            // How it works
            how_title: 'How it works in 30 seconds',
            how_sub: 'From address to real value, no complications.',
            step1_badge: '01',
            step1_title: 'Search the address',
            step1_desc: 'Enter the address, city, or Eircode of the property in Ireland.',
            step2_badge: '02',
            step2_title: 'See real sales',
            step2_desc: 'The system queries the official register and shows exact prices, dates, and locations.',
            step3_badge: '03',
            step3_title: 'Decide with confidence',
            step3_desc: 'Compare with similar properties on the same street and know if the asking price is fair.',

            // Results
            results_for: 'Results for',
            results_found: 'result(s) found',
            clear_search: 'New search',
            sort_label: 'Sort by',
            sort_date: 'Most recent first',
            sort_price_desc: 'Highest price',
            sort_price_asc: 'Lowest price',
            no_results_title: 'No properties found',
            no_results_desc: 'No registered sales found for "{{term}}" in the Property Price Register.',
            no_results_hint: 'Try another address, county, or Eircode.',

            // Card tags
            tag_high: 'High value',
            tag_medium: 'Medium value',
            tag_low: 'Entry value',

            // Search messages
            search_empty_alert: 'Enter an address, city or Eircode',
            search_loading_title: 'Searching… please wait',
            search_loading_desc: 'We scan the latest official sales from the Property Price Register. This usually takes a few seconds.',
            search_error_title: 'Error fetching data',
            search_error_desc: 'Could not query the price register at this moment. Please try again shortly.',
            address_not_informed: 'Address not informed',
            residential_property: 'Residential property',
            search_lead_alert: 'Enter an Eircode to capture the lead',
            newsletter_title: 'Get price alerts for your Eircode',
            newsletter_desc: 'Enter your email and Eircode (e.g. D24Y161) and we\'ll notify you when a new sale is registered on your street.',
            newsletter_placeholder_email: 'your@email.com',
            newsletter_placeholder_eircode: 'Eircode (e.g. D24Y161)',
            newsletter_btn: 'Subscribe',
            newsletter_note: 'We\'ll notify you when a new sale occurs on your street',
            newsletter_success: 'Success! We\'ll notify you when a new sale occurs on your street.',
            newsletter_error: 'There was an error. Please try again.',

            // Report section
            report_badge: 'Detailed report',
            report_title: 'Want the complete picture of value?',
            report_sub: 'The search shows recent sales for free. The <strong>Complete Report</strong> turns this data into a valuation analysis you can take to an agent or bank.',
            report_item1: 'Complete sales history of the property and street',
            report_item2: 'Comparison with similar properties in the county',
            report_item3: 'Updated market value estimate',
            report_item4: 'PDF export for bank or agent',
            report_item5: 'Email alert when a new sale occurs on your street',
            report_old_price: '€29',
            report_price: '€9.90',
            report_note_price: 'one-time payment • no subscription',
            report_buy_btn: 'Buy Report - €9.90',
            report_disclaimer: 'Secure payment via Stripe. Report delivered by email within 5 minutes.',

            // Preview card
            preview_type: 'VALUATION REPORT',
            preview_date: 'Generated on {{date}}',
            preview_property: 'Property',
            preview_last_sale: 'Last sale',
            preview_eircode: 'Eircode',
            preview_type_prop: 'Type',
            preview_estimated: 'Estimated value today',
            preview_sales_street: 'Sales on street (12 months)',
            preview_price_sqm: 'Average price per m²',
            preview_appreciation: 'Annual appreciation',
            preview_footer: 'Document generated from Property Price Register (PSRA) data',

            // CTA
            cta_title: 'Ready to know the real value?',
            cta_sub: 'Search any address in Ireland for free. Pay only if you want the detailed report.',
            cta_btn: 'Do a free search',

            // Footer
            footer_desc: 'Real property sale prices in Ireland, from official Property Price Register data.',
            footer_product: 'Product',
            footer_search: 'Search property',
            footer_report: 'Complete report',
            footer_company: 'Company',
            footer_how: 'How it works',
            footer_trust: 'Why trust us',
            footer_legal: 'Legal',
            footer_terms: 'Terms of use',
            footer_privacy: 'Privacy',
            footer_sources: 'Data sources',
            footer_disclaimer: '<strong>Disclaimer:</strong> Data from Ireland\'s Property Price Register (PSRA). This site is not affiliated with the Irish government. Values are historical and do not constitute professional valuation or investment advice.',
            footer_copy: '© 2026 CasaIrlanda. Free data from the Irish government.',

            // Language selector
            lang_select_label: 'Language',
            lang_current: 'Current: {{lang}}'
        },

        pt: {
            nav_search: 'Buscar',
            nav_how: 'Como funciona',
            nav_trust: 'Por que confiar',
            nav_report: 'Relatório - €9,90',

            hero_badge: 'Dados oficiais do Property Price Register (PSRA)',
            hero_title: 'Qual o <strong>preço real</strong> <br>desse imóvel?',
            hero_sub: 'Consulte o histórico oficial de vendas residenciais na Irlanda desde 2010. Sem cadastro, sem surpresa. Dados do governo, apresentados com clareza.',
            search_placeholder: 'Endereço, cidade ou Eircode (ex: D24Y161)',
            search_btn: 'Buscar preço',
            hint_d24: 'D24Y161',
            hint_dublin: 'Dublin 24',
            hint_bally: 'Ballycullen',
            hint_galway: 'Galway',

            stat_sales: 'vendas registradas',
            stat_since: 'dados desde',
            stat_counties: 'condados',

            trust_title: 'Por que milhares confiam nos dados oficiais',
            trust_sub: 'O Property Price Register é mantido pelo governo irlandês (PSRA). Cada venda registrada é um fato, não uma estimativa.',
            trust_official_title: 'Fonte oficial',
            trust_official_desc: 'Dados diretos do Property Price Register da Irlanda. Sem intermediários, sem vieses de corretor.',
            trust_history_title: 'Histórico completo',
            trust_history_desc: 'Mais de 810 mil vendas residenciais registradas desde 2010, em todos os 26 condados.',
            trust_ireland_title: 'Foco na Irlanda',
            trust_ireland_desc: 'Dado específico do mercado imobiliário irlandês, não genérico da Europa.',
            trust_nosignup_title: 'Sem cadastro',
            trust_nosignup_desc: 'Busque livremente. Não exigimos email, telefone ou cartão para ver os preços.',

            how_title: 'Como funciona em 30 segundos',
            how_sub: 'Do endereço ao valor real, sem complicação.',
            step1_badge: '01',
            step1_title: 'Busque o endereço',
            step1_desc: 'Digite o endereço, cidade ou Eircode do imóvel na Irlanda.',
            step2_badge: '02',
            step2_title: 'Veja vendas reais',
            step2_desc: 'O sistema busca no registro oficial e mostra preços, datas e locais exatos.',
            step3_badge: '03',
            step3_title: 'Decida com confiança',
            step3_desc: 'Compare com imóveis parecidos na rua e saiba se o preço pedido é justo.',

            results_for: 'Resultados para',
            results_found: 'resultado(s) encontrado(s)',
            clear_search: 'Nova busca',
            sort_label: 'Ordenar por',
            sort_date: 'Mais recentes primeiro',
            sort_price_desc: 'Preço mais alto',
            sort_price_asc: 'Preço mais baixo',
            no_results_title: 'Nenhum imóvel encontrado',
            no_results_desc: 'Não há vendas registradas para "{{term}}" no Property Price Register.',
            no_results_hint: 'Tente outro endereço, condado ou Eircode.',

            // Search messages
            search_empty_alert: 'Digite um endereço, cidade ou Eircode',
            search_loading_title: 'Buscando… aguarde',
            search_loading_desc: 'Estamos varrendo as vendas oficiais mais recentes do Property Price Register. Isso costuma levar alguns segundos.',
            search_error_title: 'Erro ao buscar dados',
            search_error_desc: 'Não foi possível consultar o registro de preços neste momento. Tente novamente em instantes.',
            address_not_informed: 'Endereço não informado',
            residential_property: 'Imóvel residencial',

            tag_high: 'Alto valor',
            tag_medium: 'Valor médio',
            tag_low: 'Baixo valor',

            report_badge: 'Relatório detalhado',
            report_title: 'Quer o retrato completo do valor?',
            report_sub: 'O buscador mostra as vendas recentes de graça. O <strong>Relatório Completo</strong> transforma esses dados em uma análise de valor que você pode levar a um corretor ou banco.',
            report_item1: 'Histórico completo de vendas do imóvel e da rua',
            report_item2: 'Comparativo com imóveis similares no condado',
            report_item3: 'Estimativa de valor de mercado atualizada',
            report_item4: 'Exportação em PDF para banco ou corretor',
            report_item5: 'Alerta por email quando houver nova venda na sua rua',
            report_old_price: '€29',
            report_price: '€9,90',
            report_note_price: 'pagamento único • sem assinatura',
            report_buy_btn: 'Comprar Relatório - €9,90',
            report_disclaimer: 'Pagamento seguro via Stripe. Relatório enviado por email em até 5 minutos.',

            preview_type: 'RELATÓRIO DE VALOR',
            preview_date: 'Gerado em {{date}}',
            preview_property: 'Imóvel',
            preview_last_sale: 'Última venda',
            preview_eircode: 'Eircode',
            preview_type_prop: 'Tipo',
            preview_estimated: 'Valor estimado hoje',
            preview_sales_street: 'Vendas na rua (12 meses)',
            preview_price_sqm: 'Preço médio por m²',
            preview_appreciation: 'Valorização anual',
            preview_footer: 'Documento gerado a partir do Property Price Register (PSRA)',

            cta_title: 'Pronto para saber o valor real?',
            cta_sub: 'Busque qualquer endereço na Irlanda de graça. Pague apenas se quiser o relatório detalhado.',
            cta_btn: 'Fazer uma busca grátis',

            footer_desc: 'Preços reais de venda de imóveis na Irlanda, a partir de dados oficiais do Property Price Register.',
            footer_product: 'Produto',
            footer_search: 'Buscar imóvel',
            footer_report: 'Relatório completo',
            footer_company: 'Empresa',
            footer_how: 'Como funciona',
            footer_trust: 'Por que confiar',
            footer_legal: 'Legal',
            footer_terms: 'Termos de uso',
            footer_privacy: 'Privacidade',
            footer_sources: 'Fontes de dados',
            footer_disclaimer: '<strong>Aviso:</strong> Os dados são do Property Price Register (PSRA) da Irlanda. Este site não é afiliado ao governo irlandês. Os valores são históricos e não constituem avaliação profissional ou recomendação de investimento.',
            footer_copy: '© 2026 CasaIrlanda. Dados gratuitos do governo irlandês.',

            lang_select_label: 'Idioma',
            lang_current: 'Atual: {{lang}}'
        },

        es: {
            nav_search: 'Buscar',
            nav_how: 'Cómo funciona',
            nav_trust: 'Por qué confiar',
            nav_report: 'Informe - €9,90',

            hero_badge: 'Datos oficiales del Property Price Register (PSRA)',
            hero_title: 'Cuál es el <strong>precio real</strong> <br>de esa propiedad?',
            hero_sub: 'Consulta el historial oficial de ventas residenciales en Irlanda desde 2010. Sin registro, sin sorpresas. Datos del gobierno, presentados con claridad.',
            search_placeholder: 'Dirección, ciudad o Eircode (ej: D24Y161)',
            search_btn: 'Buscar precio',
            hint_d24: 'D24Y161',
            hint_dublin: 'Dublin 24',
            hint_bally: 'Ballycullen',
            hint_galway: 'Galway',

            stat_sales: 'ventas registradas',
            stat_since: 'datos desde',
            stat_counties: 'condados',

            trust_title: 'Por qué miles confían en los datos oficiales',
            trust_sub: 'El Property Price Register lo mantiene el gobierno irlandés (PSRA). Cada venta registrada es un hecho, no una estimación.',
            trust_official_title: 'Fuente oficial',
            trust_official_desc: 'Datos directos del Property Price Register de Irlanda. Sin intermediarios, sin sesgos de agentes.',
            trust_history_title: 'Historial completo',
            trust_history_desc: 'Más de 810.000 ventas residenciales registradas desde 2010, en los 26 condados.',
            trust_ireland_title: 'Enfoque en Irlanda',
            trust_ireland_desc: 'Datos específicos del mercado inmobiliario irlandés, no genéricos de Europa.',
            trust_nosignup_title: 'Sin registro',
            trust_nosignup_desc: 'Busca libremente. No requerimos email, teléfono ni tarjeta para ver los precios.',

            how_title: 'Cómo funciona en 30 segundos',
            how_sub: 'De la dirección al valor real, sin complicaciones.',
            step1_badge: '01',
            step1_title: 'Busca la dirección',
            step1_desc: 'Introduce la dirección, ciudad o Eircode de la propiedad en Irlanda.',
            step2_badge: '02',
            step2_title: 'Ver ventas reales',
            step2_desc: 'El sistema consulta el registro oficial y muestra precios, fechas y ubicaciones exactas.',
            step3_badge: '03',
            step3_title: 'Decide con confianza',
            step3_desc: 'Compara con propiedades similares en la misma calle y sabe si el precio pedido es justo.',

            results_for: 'Resultados para',
            results_found: 'resultado(s) encontrado(s)',
            clear_search: 'Nueva búsqueda',
            sort_label: 'Ordenar por',
            sort_date: 'Más recientes primero',
            sort_price_desc: 'Precio más alto',
            sort_price_asc: 'Precio más bajo',
            no_results_title: 'Ninguna propiedad encontrada',
            no_results_desc: 'No hay ventas registradas para "{{term}}" en el Property Price Register.',
            no_results_hint: 'Prueba con otra dirección, condado o Eircode.',

            // Search messages
            search_empty_alert: 'Introduce una dirección, ciudad o Eircode',
            search_loading_title: 'Buscando… espera',
            search_loading_desc: 'Estamos revisando las ventas oficiales más recientes del Property Price Register. Esto suele tardar unos segundos.',
            search_error_title: 'Error al buscar datos',
            search_error_desc: 'No se pudo consultar el registro de precios en este momento. Inténtalo de nuevo en breve.',
            address_not_informed: 'Dirección no informada',
            residential_property: 'Propiedad residencial',

            tag_high: 'Alto valor',
            tag_medium: 'Valor medio',
            tag_low: 'Valor bajo',

            report_badge: 'Informe detallado',
            report_title: '¿Quieres la imagen completa del valor?',
            report_sub: 'La búsqueda muestra ventas recientes gratis. El <strong>Informe Completo</strong> convierte estos datos en un análisis de valor que puedes llevar a un agente o banco.',
            report_item1: 'Historial completo de ventas de la propiedad y la calle',
            report_item2: 'Comparación con propiedades similares en el condado',
            report_item3: 'Estimación de valor de mercado actualizada',
            report_item4: 'Exportación en PDF para banco o agente',
            report_item5: 'Alerta por email cuando haya una nueva venta en tu calle',
            report_old_price: '€29',
            report_price: '€9,90',
            report_note_price: 'pago único • sin suscripción',
            report_buy_btn: 'Comprar Informe - €9,90',
            report_disclaimer: 'Pago seguro vía Stripe. Informe entregado por email en 5 minutos.',

            preview_type: 'INFORME DE VALORACIÓN',
            preview_date: 'Generado el {{date}}',
            preview_property: 'Propiedad',
            preview_last_sale: 'Última venta',
            preview_eircode: 'Eircode',
            preview_type_prop: 'Tipo',
            preview_estimated: 'Valor estimado hoy',
            preview_sales_street: 'Ventas en la calle (12 meses)',
            preview_price_sqm: 'Precio medio por m²',
            preview_appreciation: 'Apreciación anual',
            preview_footer: 'Documento generado desde Property Price Register (PSRA)',

            cta_title: '¿Listo para saber el valor real?',
            cta_sub: 'Busca cualquier dirección en Irlanda gratis. Paga solo si quieres el informe detallado.',
            cta_btn: 'Hacer búsqueda gratis',

            footer_desc: 'Precios reales de venta de propiedades en Irlanda, desde datos oficiales del Property Price Register.',
            footer_product: 'Producto',
            footer_search: 'Buscar propiedad',
            footer_report: 'Informe completo',
            footer_company: 'Empresa',
            footer_how: 'Cómo funciona',
            footer_trust: 'Por qué confiar',
            footer_legal: 'Legal',
            footer_terms: 'Términos de uso',
            footer_privacy: 'Privacidad',
            footer_sources: 'Fuentes de datos',
            footer_disclaimer: '<strong>Aviso:</strong> Los datos son del Property Price Register (PSRA) de Irlanda. Este sitio no está afiliado al gobierno irlandés. Los valores son históricos y no constituyen valoración profesional ni consejo de inversión.',
            footer_copy: '© 2026 CasaIrlanda. Datos gratuitos del gobierno irlandés.',

            lang_select_label: 'Idioma',
            lang_current: 'Actual: {{lang}}'
        },

        fr: {
            nav_search: 'Rechercher',
            nav_how: 'Comment ça marche',
            nav_trust: 'Pourquoi nous faire confiance',
            nav_report: 'Rapport - €9,90',

            hero_badge: 'Données officielles du Property Price Register (PSRA)',
            hero_title: 'Quel est le <strong>vrai prix</strong> <br>de ce bien?',
            hero_sub: 'Consultez l\'historique officiel des ventes résidentielles en Irlande depuis 2010. Sans inscription, sans surprise. Données du gouvernement, présentées avec clarté.',
            search_placeholder: 'Adresse, ville ou Eircode (ex: D24Y161)',
            search_btn: 'Chercher le prix',
            hint_d24: 'D24Y161',
            hint_dublin: 'Dublin 24',
            hint_bally: 'Ballycullen',
            hint_galway: 'Galway',

            stat_sales: 'ventes enregistrées',
            stat_since: 'données depuis',
            stat_counties: 'comtés',

            trust_title: 'Pourquoi des milliers font confiance aux données officielles',
            trust_sub: 'Le Property Price Register est géré par le gouvernement irlandais (PSRA). Chaque vente enregistrée est un fait, pas une estimation.',
            trust_official_title: 'Source officielle',
            trust_official_desc: 'Données directes du Property Price Register d\'Irlande. Sans intermédiaires, sans biais d\'agent.',
            trust_history_title: 'Historique complet',
            trust_history_desc: 'Plus de 810 000 ventes résidentielles enregistrées depuis 2010, dans les 26 comtés.',
            trust_ireland_title: 'Focus sur l\'Irlande',
            trust_ireland_desc: 'Données spécifiques au marché immobilier irlandais, pas génériques pour l\'Europe.',
            trust_nosignup_title: 'Sans inscription',
            trust_nosignup_desc: 'Recherchez librement. Nous ne demandons ni email, ni téléphone, ni carte pour voir les prix.',

            how_title: 'Comment ça marche en 30 secondes',
            how_sub: 'De l\'adresse à la vraie valeur, sans complications.',
            step1_badge: '01',
            step1_title: 'Cherchez l\'adresse',
            step1_desc: 'Entrez l\'adresse, la ville ou l\'Eircode du bien en Irlande.',
            step2_badge: '02',
            step2_title: 'Voir les ventes réelles',
            step2_desc: 'Le système interroge le registre officiel et affiche les prix, dates et lieux exacts.',
            step3_badge: '03',
            step3_title: 'Décidez en confiance',
            step3_desc: 'Comparez avec des biens similaires dans la même rue et sachez si le prix demandé est juste.',

            results_for: 'Résultats pour',
            results_found: 'résultat(s) trouvé(s)',
            clear_search: 'Nouvelle recherche',
            sort_label: 'Trier par',
            sort_date: 'Plus récent d\'abord',
            sort_price_desc: 'Prix le plus haut',
            sort_price_asc: 'Prix le plus bas',
            no_results_title: 'Aucun bien trouvé',
            no_results_desc: 'Aucune vente enregistrée pour "{{term}}" dans le Property Price Register.',
            no_results_hint: 'Essayez une autre adresse, comté ou Eircode.',

            // Search messages
            search_empty_alert: 'Entrez une adresse, ville ou Eircode',
            search_loading_title: 'Recherche… veuillez patienter',
            search_loading_desc: 'Nous parcourons les ventes officielles récentes du Property Price Register. Cela prend généralement quelques secondes.',
            search_error_title: 'Erreur lors de la recherche',
            search_error_desc: 'Impossible de consulter le registre des prix pour le moment. Réessayez dans un instant.',
            address_not_informed: 'Adresse non renseignée',
            residential_property: 'Bien résidentiel',

            tag_high: 'Valeur élevée',
            tag_medium: 'Valeur moyenne',
            tag_low: 'Valeur d\'entrée',

            report_badge: 'Rapport détaillé',
            report_title: 'Voulez-vous l\'image complète de la valeur?',
            report_sub: 'La recherche montre les ventes récentes gratuitement. Le <strong>Rapport Complet</strong> transforme ces données en une analyse de valeur que vous pouvez apporter à un agent ou une banque.',
            report_item1: 'Historique complet des ventes du bien et de la rue',
            report_item2: 'Comparaison avec des biens similaires dans le comté',
            report_item3: 'Estimation de la valeur de marché à jour',
            report_item4: 'Export PDF pour banque ou agent',
            report_item5: 'Alerte email lors d\'une nouvelle vente dans votre rue',
            report_old_price: '€29',
            report_price: '€9,90',
            report_note_price: 'paiement unique • sans abonnement',
            report_buy_btn: 'Acheter le Rapport - €9,90',
            report_disclaimer: 'Paiement sécurisé via Stripe. Rapport livré par email sous 5 minutes.',

            preview_type: 'RAPPORT D\'ÉVALUATION',
            preview_date: 'Généré le {{date}}',
            preview_property: 'Bien',
            preview_last_sale: 'Dernière vente',
            preview_eircode: 'Eircode',
            preview_type_prop: 'Type',
            preview_estimated: 'Valeur estimée aujourd\'hui',
            preview_sales_street: 'Ventes dans la rue (12 mois)',
            preview_price_sqm: 'Prix moyen au m²',
            preview_appreciation: 'Appréciation annuelle',
            preview_footer: 'Document généré à partir du Property Price Register (PSRA)',

            cta_title: 'Prêt à connaître la vraie valeur?',
            cta_sub: 'Recherchez n\'importe quelle adresse en Irlande gratuitement. Payez seulement si vous voulez le rapport détaillé.',
            cta_btn: 'Faire une recherche gratuite',

            footer_desc: 'Vrais prix de vente de biens en Irlande, à partir des données officielles du Property Price Register.',
            footer_product: 'Produit',
            footer_search: 'Chercher un bien',
            footer_report: 'Rapport complet',
            footer_company: 'Entreprise',
            footer_how: 'Comment ça marche',
            footer_trust: 'Pourquoi nous faire confiance',
            footer_legal: 'Mentions légales',
            footer_terms: 'Conditions d\'utilisation',
            footer_privacy: 'Confidentialité',
            footer_sources: 'Sources de données',
            footer_disclaimer: '<strong>Avertissement:</strong> Les données proviennent du Property Price Register (PSRA) d\'Irlande. Ce site n\'est pas affilié au gouvernement irlandais. Les valeurs sont historiques et ne constituent pas une évaluation professionnelle ni un conseil d\'investissement.',
            footer_copy: '© 2026 CasaIrlanda. Données gratuites du gouvernement irlandais.',

            lang_select_label: 'Langue',
            lang_current: 'Actuel: {{lang}}'
        },

        de: {
            nav_search: 'Suchen',
            nav_how: 'So funktioniert\'s',
            nav_trust: 'Warum vertrauen',
            nav_report: 'Bericht - €9,90',

            hero_badge: 'Offizielle Property Price Register (PSRA) Daten',
            hero_title: 'Was ist der <strong>echte Preis</strong> <br>dieser Immobilie?',
            hero_sub: 'Prüfen Sie die offizielle Verkaufshistorie für Wohnimmobilien in Irland seit 2010. Keine Anmeldung, keine Überraschungen. Regierungsdaten, klar präsentiert.',
            search_placeholder: 'Adresse, Stadt oder Eircode (z.B. D24Y161)',
            search_btn: 'Preis suchen',
            hint_d24: 'D24Y161',
            hint_dublin: 'Dublin 24',
            hint_bally: 'Ballycullen',
            hint_galway: 'Galway',

            stat_sales: 'erfasste Verkäufe',
            stat_since: 'Daten seit',
            stat_counties: 'Counties',

            trust_title: 'Warum Tausende offiziellen Daten vertrauen',
            trust_sub: 'Das Property Price Register wird von der irischen Regierung (PSRA) geführt. Jeder erfasste Verkauf ist ein Fakt, keine Schätzung.',
            trust_official_title: 'Offizielle Quelle',
            trust_official_desc: 'Daten direkt aus Irlands Property Price Register. Keine Mittelsmänner, keine Makler-Voreingenommenheit.',
            trust_history_title: 'Vollständige Historie',
            trust_history_desc: 'Über 810.000 Wohnimmobilien-Verkäufe seit 2010 erfasst, in allen 26 Counties.',
            trust_ireland_title: 'Irland-Fokus',
            trust_ireland_desc: 'Spezifische Daten für den irischen Immobilienmarkt, nicht generisch für Europa.',
            trust_nosignup_title: 'Keine Anmeldung',
            trust_nosignup_desc: 'Suchen Sie frei. Wir verlangen keine E-Mail, Telefon oder Karte für Preise.',

            how_title: 'Wie es in 30 Sekunden funktioniert',
            how_sub: 'Von der Adresse zum echten Wert, ohne Komplikationen.',
            step1_badge: '01',
            step1_title: 'Adresse suchen',
            step1_desc: 'Geben Sie die Adresse, Stadt oder den Eircode der Immobilie in Irland ein.',
            step2_badge: '02',
            step2_title: 'Echte Verkäufe sehen',
            step2_desc: 'Das System fragt das offizielle Register ab und zeigt exakte Preise, Daten und Orte.',
            step3_badge: '03',
            step3_title: 'Mit Vertrauen entscheiden',
            step3_desc: 'Vergleichen Sie mit ähnlichen Immobilien in derselben Straße und wissen Sie, ob der Angebotspreis fair ist.',

            results_for: 'Ergebnisse für',
            results_found: 'Ergebnis(se) gefunden',
            clear_search: 'Neue Suche',
            sort_label: 'Sortieren nach',
            sort_date: 'Neueste zuerst',
            sort_price_desc: 'Höchster Preis',
            sort_price_asc: 'Niedrigster Preis',
            no_results_title: 'Keine Immobilie gefunden',
            no_results_desc: 'Keine erfassten Verkäufe für "{{term}}" im Property Price Register.',
            no_results_hint: 'Versuchen Sie eine andere Adresse, County oder Eircode.',

            // Search messages
            search_empty_alert: 'Geben Sie eine Adresse, Stadt oder Eircode ein',
            search_loading_title: 'Suche… bitte warten',
            search_loading_desc: 'Wir durchsuchen die neuesten offiziellen Verkäufe des Property Price Register. Das dauert in der Regel einige Sekunden.',
            search_error_title: 'Fehler bei der Suche',
            search_error_desc: 'Der Preisregister konnte momentan nicht abgefragt werden. Bitte versuchen Sie es in Kürze erneut.',
            address_not_informed: 'Adresse nicht angegeben',
            residential_property: 'Wohnimmobilie',

            tag_high: 'Hoher Wert',
            tag_medium: 'Mittlerer Wert',
            tag_low: 'Einstiegswert',

            report_badge: 'Detaillierter Bericht',
            report_title: 'Wollen Sie das vollständige Wertbild?',
            report_sub: 'Die Suche zeigt aktuelle Verkäufe kostenlos. Der <strong>Vollständige Bericht</strong> wandelt diese Daten in eine Wertanalyse um, die Sie einem Makler oder einer Bank vorlegen können.',
            report_item1: 'Vollständige Verkaufshistorie der Immobilie und Straße',
            report_item2: 'Vergleich mit ähnlichen Immobilien im County',
            report_item3: 'Aktuelle Marktwert-Schätzung',
            report_item4: 'PDF-Export für Bank oder Makler',
            report_item5: 'E-Mail-Alarm bei neuem Verkauf in Ihrer Straße',
            report_old_price: '€29',
            report_price: '€9,90',
            report_note_price: 'Einmalzahlung • kein Abo',
            report_buy_btn: 'Bericht kaufen - €9,90',
            report_disclaimer: 'Sichere Zahlung via Stripe. Bericht per E-Mail innerhalb von 5 Minuten.',

            preview_type: 'BEWERTUNGSBERICHT',
            preview_date: 'Erstellt am {{date}}',
            preview_property: 'Immobilie',
            preview_last_sale: 'Letzter Verkauf',
            preview_eircode: 'Eircode',
            preview_type_prop: 'Typ',
            preview_estimated: 'Geschätzter Wert heute',
            preview_sales_street: 'Verkäufe in der Straße (12 Monate)',
            preview_price_sqm: 'Durchschnittspreis pro m²',
            preview_appreciation: 'Jährliche Wertsteigerung',
            preview_footer: 'Dokument generiert aus Property Price Register (PSRA) Daten',

            cta_title: 'Bereit, den echten Wert zu kennen?',
            cta_sub: 'Suchen Sie jede Adresse in Irland kostenlos. Zahlen Sie nur, wenn Sie den detaillierten Bericht wollen.',
            cta_btn: 'Kostenlose Suche starten',

            footer_desc: 'Echte Immobilienverkaufspreise in Irland, aus offiziellen Property Price Register Daten.',
            footer_product: 'Produkt',
            footer_search: 'Immobilie suchen',
            footer_report: 'Vollständiger Bericht',
            footer_company: 'Unternehmen',
            footer_how: 'So funktioniert\'s',
            footer_trust: 'Warum vertrauen',
            footer_legal: 'Rechtliches',
            footer_terms: 'Nutzungsbedingungen',
            footer_privacy: 'Datenschutz',
            footer_sources: 'Datenquellen',
            footer_disclaimer: '<strong>Hinweis:</strong> Daten aus Irlands Property Price Register (PSRA). Diese Seite ist nicht mit der irischen Regierung verbunden. Werte sind historisch und stellen keine professionelle Bewertung oder Anlageberatung dar.',
            footer_copy: '© 2026 CasaIrlanda. Kostenlose Daten der irischen Regierung.',

            lang_select_label: 'Sprache',
            lang_current: 'Aktuell: {{lang}}'
        },

        it: {
            nav_search: 'Cerca',
            nav_how: 'Come funziona',
            nav_trust: 'Perché fidarsi',
            nav_report: 'Report - €9,90',

            hero_badge: 'Dati ufficiali Property Price Register (PSRA)',
            hero_title: 'Qual è il <strong>vero prezzo</strong> <br>di quell\'immobile?',
            hero_sub: 'Consulta lo storico ufficiale delle vendite residenziali in Irlanda dal 2010. Nessuna registrazione, nessuna sorpresa. Dati governativi, presentati con chiarezza.',
            search_placeholder: 'Indirizzo, città o Eircode (es: D24Y161)',
            search_btn: 'Cerca prezzo',
            hint_d24: 'D24Y161',
            hint_dublin: 'Dublin 24',
            hint_bally: 'Ballycullen',
            hint_galway: 'Galway',

            stat_sales: 'vendite registrate',
            stat_since: 'dati dal',
            stat_counties: 'contee',

            trust_title: 'Perché migliaia si fidano dei dati ufficiali',
            trust_sub: 'Il Property Price Register è gestito dal governo irlandese (PSRA). Ogni vendita registrata è un fatto, non una stima.',
            trust_official_title: 'Fonte ufficiale',
            trust_official_desc: 'Dati diretti dal Property Price Register d\'Irlanda. Nessun intermediario, nessun bias da agenti.',
            trust_history_title: 'Storico completo',
            trust_history_desc: 'Oltre 810.000 vendite residenziali registrate dal 2010, in tutte le 26 contee.',
            trust_ireland_title: 'Focus sull\'Irlanda',
            trust_ireland_desc: 'Dati specifici per il mercato immobiliare irlandese, non generici per l\'Europa.',
            trust_nosignup_title: 'Nessuna registrazione',
            trust_nosignup_desc: 'Cerca liberamente. Non richiediamo email, telefono o carta per vedere i prezzi.',

            how_title: 'Come funziona in 30 secondi',
            how_sub: 'Dall\'indirizzo al valore reale, senza complicazioni.',
            step1_badge: '01',
            step1_title: 'Cerca l\'indirizzo',
            step1_desc: 'Inserisci l\'indirizzo, la città o l\'Eircode dell\'immobile in Irlanda.',
            step2_badge: '02',
            step2_title: 'Vedi vendite reali',
            step2_desc: 'Il sistema interroga il registro ufficiale e mostra prezzi, date e luoghi esatti.',
            step3_badge: '03',
            step3_title: 'Decidi con fiducia',
            step3_desc: 'Confronta con immobili simili nella stessa strada e scopri se il prezzo richiesto è giusto.',

            results_for: 'Risultati per',
            results_found: 'risultato(i) trovato(i)',
            clear_search: 'Nuova ricerca',
            sort_label: 'Ordina per',
            sort_date: 'Più recenti prima',
            sort_price_desc: 'Prezzo più alto',
            sort_price_asc: 'Prezzo più basso',
            no_results_title: 'Nessun immobile trovato',
            no_results_desc: 'Nessuna vendita registrata per "{{term}}" nel Property Price Register.',
            no_results_hint: 'Prova con un altro indirizzo, contea o Eircode.',

            // Search messages
            search_empty_alert: 'Inserisci un indirizzo, città o Eircode',
            search_loading_title: 'Ricerca… attendere prego',
            search_loading_desc: 'Stiamo scorrendo le vendite ufficiali più recenti del Property Price Register. Di solito richiede alcuni secondi.',
            search_error_title: 'Errore durante la ricerca',
            search_error_desc: 'Impossibile consultare il registro dei prezzi al momento. Riprova tra breve.',
            address_not_informed: 'Indirizzo non specificato',
            residential_property: 'Immobile residenziale',

            tag_high: 'Valore alto',
            tag_medium: 'Valore medio',
            tag_low: 'Valore basso',

            report_badge: 'Report dettagliato',
            report_title: 'Vuoi l\'immagine completa del valore?',
            report_sub: 'La ricerca mostra le vendite recenti gratis. Il <strong>Report Completo</strong> trasforma questi dati in un\'analisi di valore che puoi portare a un agente o banca.',
            report_item1: 'Storico completo vendite dell\'immobile e della via',
            report_item2: 'Confronto con immobili simili nella contea',
            report_item3: 'Stima valore di mercato aggiornata',
            report_item4: 'Esportazione PDF per banca o agente',
            report_item5: 'Avviso email per nuove vendite nella tua via',
            report_old_price: '€29',
            report_price: '€9,90',
            report_note_price: 'pagamento unico • niente abbonamento',
            report_buy_btn: 'Acquista Report - €9,90',
            report_disclaimer: 'Pagamento sicuro via Stripe. Report consegnato via email entro 5 minuti.',

            preview_type: 'REPORT DI VALUTAZIONE',
            preview_date: 'Generato il {{date}}',
            preview_property: 'Immobile',
            preview_last_sale: 'Ultima vendita',
            preview_eircode: 'Eircode',
            preview_type_prop: 'Tipo',
            preview_estimated: 'Valore stimato oggi',
            preview_sales_street: 'Vendite nella via (12 mesi)',
            preview_price_sqm: 'Prezzo medio al m²',
            preview_appreciation: 'Apprezzamento annuo',
            preview_footer: 'Documento generato da Property Price Register (PSRA)',

            cta_title: 'Pronto a conoscere il vero valore?',
            cta_sub: 'Cerca qualsiasi indirizzo in Irlanda gratis. Paga solo se vuoi il report dettagliato.',
            cta_btn: 'Fai una ricerca gratis',

            footer_desc: 'Veri prezzi di vendita immobili in Irlanda, da dati ufficiali Property Price Register.',
            footer_product: 'Prodotto',
            footer_search: 'Cerca immobile',
            footer_report: 'Report completo',
            footer_company: 'Azienda',
            footer_how: 'Come funziona',
            footer_trust: 'Perché fidarsi',
            footer_legal: 'Legale',
            footer_terms: 'Termini d\'uso',
            footer_privacy: 'Privacy',
            footer_sources: 'Fonti dati',
            footer_disclaimer: '<strong>Avviso:</strong> I dati provengono dal Property Price Register (PSRA) d\'Irlanda. Questo sito non è affiliato al governo irlandese. I valori sono storici e non costituiscono valutazione professionale o consiglio d\'investimento.',
            footer_copy: '© 2026 CasaIrlanda. Dati gratuiti del governo irlandese.',

            lang_select_label: 'Lingua',
            lang_current: 'Attuale: {{lang}}'
        },

        pl: {
            nav_search: 'Szukaj',
            nav_how: 'Jak to działa',
            nav_trust: 'Dlaczego warto ufać',
            nav_report: 'Raport - €9,90',

            hero_badge: 'Oficjalne dane Property Price Register (PSRA)',
            hero_title: 'Jaka jest <strong>prawdziwa cena</strong> <br>tej nieruchomości?',
            hero_sub: 'Sprawdź oficjalną historię sprzedaży nieruchomości mieszkalnych w Irlandii od 2010 r. Bez rejestracji, bez niespodzianek. Dane rządowe, prezentowane jasno.',
            search_placeholder: 'Adres, miasto lub Eircode (np. D24Y161)',
            search_btn: 'Szukaj ceny',
            hint_d24: 'D24Y161',
            hint_dublin: 'Dublin 24',
            hint_bally: 'Ballycullen',
            hint_galway: 'Galway',

            stat_sales: 'zarejestrowanych sprzedaży',
            stat_since: 'dane od',
            stat_counties: 'okręgów',

            trust_title: 'Dlaczego tysiące ufa oficjalnym danym',
            trust_sub: 'Property Price Register prowadzony jest przez rząd irlandzki (PSRA). Każda zarejestrowana sprzedaż to fakt, a nie szacunek.',
            trust_official_title: 'Źródło oficjalne',
            trust_official_desc: 'Dane prosto z Property Price Register Irlandii. Bez pośredników, bez stronniczości agentów.',
            trust_history_title: 'Pełna historia',
            trust_history_desc: 'Ponad 810 000 sprzedaży nieruchomości mieszkalnych zarejestrowanych od 2010 r., we wszystkich 26 okręgach.',
            trust_ireland_title: 'Skupienie na Irlandii',
            trust_ireland_desc: 'Dane specyficzne dla rynku nieruchomości irlandzkiego, nie ogólne dla Europy.',
            trust_nosignup_title: 'Bez rejestracji',
            trust_nosignup_desc: 'Szukaj swobodnie. Nie wymagamy e-maila, telefonu ani karty, by zobaczyć ceny.',

            how_title: 'Jak to działa w 30 sekund',
            how_sub: 'Od adresu do prawdziwej wartości, bez komplikacji.',
            step1_badge: '01',
            step1_title: 'Wyszukaj adres',
            step1_desc: 'Wpisz adres, miasto lub Eircode nieruchomości w Irlandii.',
            step2_badge: '02',
            step2_title: 'Zobacz prawdziwe sprzedarze',
            step2_desc: 'System pyta rejestr urzędowy i pokazuje dokładne ceny, daty i lokalizacje.',
            step3_badge: '03',
            step3_title: 'Decyduj z pewnością',
            step3_desc: 'Porównaj z podobnymi nieruchomościami na tej samej ulicy i dowiedz się, czy cena ofertowa jest uczciwa.',

            results_for: 'Wyniki dla',
            results_found: 'znaleziono wynik(ów)',
            clear_search: 'Nowe wyszukiwanie',
            sort_label: 'Sortuj wg',
            sort_date: 'Najnowsze najpierw',
            sort_price_desc: 'Najwyższa cena',
            sort_price_asc: 'Najniższa cena',
            no_results_title: 'Nie znaleziono nieruchomości',
            no_results_desc: 'Brak zarejestrowanych sprzedaży dla "{{term}}" w Property Price Register.',
            no_results_hint: 'Spróbuj innego adresu, okręgu lub Eircode.',

            // Search messages
            search_empty_alert: 'Wpisz adres, miasto lub Eircode',
            search_loading_title: 'Wyszukiwanie… proszę czekać',
            search_loading_desc: 'Przeglądamy najnowsze oficjalne sprzedaże z Property Price Register. Zwykle trwa to kilka sekund.',
            search_error_title: 'Błąd wyszukiwania',
            search_error_desc: 'Nie można skonsultować rejestru cen w tej chwili. Spróbuj ponownie za chwilę.',
            address_not_informed: 'Adres nie podano',
            residential_property: 'Nieruchomość mieszkalna',

            tag_high: 'Wysoka wartość',
            tag_medium: 'Wartość średnia',
            tag_low: 'Wartość niska',

            report_badge: 'Szczegółowy raport',
            report_title: 'Chcesz kompletny obraz wartości?',
            report_sub: 'Wyszukiwanie pokazuje ostatnie sprzedarze za darmo. <strong>Pełny Raport</strong> zamienia te dane w analizę wartości, którą możesz podać agentowi lub bankowi.',
            report_item1: 'Pełna historia sprzedaży nieruchomości i ulicy',
            report_item2: 'Porównanie z podobnymi nieruchomościami w okręgu',
            report_item3: 'Aktualne oszacowanie wartości rynkowej',
            report_item4: 'Eksport PDF dla banku lub agenta',
            report_item5: 'Alert e-mail przy nowej sprzedaży na Twojej ulicy',
            report_old_price: '€29',
            report_price: '€9,90',
            report_note_price: 'płatność jednorazowa • bez abonamentu',
            report_buy_btn: 'Kup Raport - €9,90',
            report_disclaimer: 'Bezpieczna płatność przez Stripe. Raport dostarczony e-mailem w 5 minut.',

            preview_type: 'RAPORT WYCENY',
            preview_date: 'Wygenerowano {{date}}',
            preview_property: 'Nieruchomość',
            preview_last_sale: 'Ostatnia sprzedaż',
            preview_eircode: 'Eircode',
            preview_type_prop: 'Typ',
            preview_estimated: 'Szacunkowa wartość dzisiaj',
            preview_sales_street: 'Sprzedaże na ulicy (12 mies.)',
            preview_price_sqm: 'Średnia cena za m²',
            preview_appreciation: 'Wzrost wartości rocznie',
            preview_footer: 'Dokument wygenerowany z danych Property Price Register (PSRA)',

            cta_title: 'Gotowy, by poznać prawdziwą wartość?',
            cta_sub: 'Wyszukaj dowolny adres w Irlandii za darmo. Zapłać tylko, jeśli chcesz szczegółowy raport.',
            cta_btn: 'Rozpocznij darmowe wyszukiwanie',

            footer_desc: 'Prawdziwe ceny sprzedaży nieruchomości w Irlandii, z oficjalnych danych Property Price Register.',
            footer_product: 'Produkt',
            footer_search: 'Szukaj nieruchomości',
            footer_report: 'Pełny raport',
            footer_company: 'Firma',
            footer_how: 'Jak to działa',
            footer_trust: 'Dlaczego warto ufać',
            footer_legal: 'Informacje prawne',
            footer_terms: 'Warunki użytkowania',
            footer_privacy: 'Prywatność',
            footer_sources: 'Źródła danych',
            footer_disclaimer: '<strong>Zastrzeżenie:</strong> Dane z Property Price Register (PSRA) Irlandii. Ta strona nie jest powiązana z rządem irlandzkim. Wartości są historyczne i nie stanowią profesjonalnej wyceny ani porady inwestycyjnej.',
            footer_copy: '© 2026 CasaIrlanda. Dane darmowe rządu irlandzkiego.',

            lang_select_label: 'Język',
            lang_current: 'Aktualny: {{lang}}'
        }
    },

    // Inicialização
    init() {
        // 1. Tenta ler do localStorage
        const saved = localStorage.getItem('casairlanda_lang');
        if (saved && this.supportedLangs.includes(saved)) {
            this.currentLang = saved;
        } else {
            // 2. Detecta do navegador
            const browserLang = navigator.language.split('-')[0];
            if (this.supportedLangs.includes(browserLang)) {
                this.currentLang = browserLang;
            }
        }

        // 3. Aplica
        this.apply();

        // 4. Cria seletor no navbar
        this.createSelector();

        // 5. Expõe globalmente para o script.js usar
        window.I18N = this;
    },

    // Aplica traduções ao DOM
    apply() {
        const t = this.translations[this.currentLang];
        if (!t) return;

        // Elementos com data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (t[key]) {
                // Se o elemento tem HTML (ex: strong dentro), preserva estrutura
                if (el.innerHTML.includes('<') && key.includes('html')) {
                    el.innerHTML = t[key];
                } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = t[key];
                } else {
                    el.textContent = t[key];
                }
            }
        });

        // Elementos com data-i18n-html (para innerHTML)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.dataset.i18nHtml;
            if (t[key]) {
                el.innerHTML = t[key];
            }
        });

        // Atualiza seletor ativo
        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === this.currentLang);
        });

        // Atualiza botão do seletor
        const btn = document.getElementById('lang-btn');
        if (btn) {
            const flag = this.langFlags[this.currentLang];
            const name = this.langNames[this.currentLang];
            btn.innerHTML = `<span class="lang-flag">${flag}</span><span class="lang-name">${name}</span><span class="lang-chevron">▼</span>`;
        }

        // Atualiza html lang
        document.documentElement.lang = this.currentLang;

        // Dispara evento customizado para outros scripts
        window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: this.currentLang } }));
    },

    // Cria o dropdown de idiomas no navbar
    createSelector() {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;

        // Remove seletor antigo se existir
        const old = document.getElementById('lang-selector-wrapper');
        if (old) old.remove();

        const wrapper = document.createElement('div');
        wrapper.id = 'lang-selector-wrapper';
        wrapper.className = 'lang-selector-wrapper';
        wrapper.innerHTML = `
            <button type="button" class="btn btn-lang" id="lang-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="${this.translations[this.currentLang].lang_select_label}">
                <span class="lang-flag">${this.langFlags[this.currentLang]}</span>
                <span class="lang-name">${this.langNames[this.currentLang]}</span>
                <span class="lang-chevron">▼</span>
            </button>
            <div class="lang-dropdown" id="lang-dropdown" role="listbox" aria-label="${this.translations[this.currentLang].lang_select_label}" hidden>
                ${this.supportedLangs.map(lang => `
                    <button type="button" class="lang-option${lang === this.currentLang ? ' active' : ''}" data-lang="${lang}" role="option" aria-selected="${lang === this.currentLang}">
                        <span class="lang-flag">${this.langFlags[lang]}</span>
                        <span class="lang-name">${this.langNames[lang]}</span>
                    </button>
                `).join('')}
            </div>
        `;

        // Insere antes do botão "Report"
        const reportBtn = navLinks.querySelector('.nav-btn');
        if (reportBtn) {
            navLinks.insertBefore(wrapper, reportBtn);
        } else {
            navLinks.appendChild(wrapper);
        }

        // Event listeners
        const btn = wrapper.querySelector('#lang-btn');
        const dropdown = wrapper.querySelector('#lang-dropdown');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !dropdown.hidden;
            dropdown.hidden = isOpen;
            btn.setAttribute('aria-expanded', !isOpen);
        });

        dropdown.querySelectorAll('.lang-option').forEach(opt => {
            opt.addEventListener('click', () => {
                this.setLanguage(opt.dataset.lang);
                dropdown.hidden = true;
                btn.setAttribute('aria-expanded', 'false');
            });
        });

        // Fecha ao clicar fora
        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) {
                dropdown.hidden = true;
                btn.setAttribute('aria-expanded', 'false');
            }
        });

        // Fecha com Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                dropdown.hidden = true;
                btn.setAttribute('aria-expanded', 'false');
            }
        });
    },

    // Muda idioma
    setLanguage(lang) {
        if (!this.supportedLangs.includes(lang)) return;
        this.currentLang = lang;
        localStorage.setItem('casairlanda_lang', lang);
        this.apply();
    },

    // Helper para traduzir dinamicamente (usado pelo script.js)
    t(key, replacements = {}) {
        const text = this.translations[this.currentLang]?.[key] || this.translations[this.defaultLang]?.[key] || key;
        return text.replace(/\{\{(\w+)\}\}/g, (match, k) => replacements[k] || match);
    },

    // Formata data no idioma atual
    formatDate(date) {
        try {
            return new Date(date).toLocaleDateString(this.currentLang === 'en' ? 'en-GB' : this.currentLang, {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        } catch {
            return new Date(date).toLocaleDateString('en-GB');
        }
    },

    // Formata moeda
    formatCurrency(amount) {
        return new Intl.NumberFormat(this.currentLang === 'en' ? 'en-IE' : this.currentLang, {
            style: 'currency',
            currency: 'EUR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }
};

// Auto-inicializa quando DOM pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => I18N.init());
} else {
    I18N.init();
}