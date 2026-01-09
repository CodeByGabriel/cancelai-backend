/**
 * Configurações centrais do Cancelaí
 *
 * SEGURANÇA: Todas as configurações sensíveis vêm de variáveis de ambiente.
 * Valores padrão são seguros e restritivos.
 */
export declare const config: {
    readonly server: {
        readonly port: number;
        readonly host: string;
        readonly maxFileSize: number;
        readonly maxFiles: number;
    };
    readonly cors: {
        readonly origin: string;
    };
    readonly rateLimit: {
        readonly max: number;
        readonly timeWindow: string;
    };
    readonly upload: {
        readonly allowedMimeTypes: readonly ["application/pdf", "text/csv", "text/plain", "application/vnd.ms-excel", "application/csv", "application/x-csv", "text/x-csv", "text/comma-separated-values", "application/octet-stream"];
        readonly allowedExtensions: readonly [".pdf", ".csv", ".txt"];
    };
    readonly detection: {
        readonly minOccurrences: 2;
        readonly dateToleranceDays: 5;
        readonly amountTolerancePercent: 0.15;
        readonly similarityThreshold: 0.7;
        readonly confidenceThresholds: {
            readonly high: 0.85;
            readonly medium: 0.6;
        };
    };
    readonly version: "1.0.0";
};
/**
 * Assinaturas conhecidas para melhor detecção e categorização
 * Isso melhora a precisão e permite instruções de cancelamento
 */
export declare const knownSubscriptions: {
    readonly netflix: {
        readonly patterns: readonly ["netflix", "nflx"];
        readonly category: "streaming";
        readonly cancelUrl: "https://www.netflix.com/cancelplan";
    };
    readonly amazonPrime: {
        readonly patterns: readonly ["amazon prime", "prime video", "amzn prime", "amz*prime"];
        readonly category: "streaming";
        readonly cancelUrl: "https://www.amazon.com.br/hz/mycd/myx";
    };
    readonly disneyPlus: {
        readonly patterns: readonly ["disney+", "disney plus", "disneyplus"];
        readonly category: "streaming";
        readonly cancelUrl: "https://www.disneyplus.com/account";
    };
    readonly hboMax: {
        readonly patterns: readonly ["hbo max", "hbomax", "max"];
        readonly category: "streaming";
        readonly cancelUrl: "https://www.max.com/account";
    };
    readonly globoplay: {
        readonly patterns: readonly ["globoplay", "globo play"];
        readonly category: "streaming";
        readonly cancelUrl: "https://globoplay.globo.com/minha-conta/";
    };
    readonly paramount: {
        readonly patterns: readonly ["paramount+", "paramount plus"];
        readonly category: "streaming";
        readonly cancelUrl: "https://www.paramountplus.com/account/";
    };
    readonly spotify: {
        readonly patterns: readonly ["spotify", "spotfy"];
        readonly category: "music";
        readonly cancelUrl: "https://www.spotify.com/br/account/subscription/";
    };
    readonly deezer: {
        readonly patterns: readonly ["deezer"];
        readonly category: "music";
        readonly cancelUrl: "https://www.deezer.com/account/subscription";
    };
    readonly appleMusicOne: {
        readonly patterns: readonly ["apple music", "apple one", "itunes"];
        readonly category: "music";
        readonly cancelUrl: "https://support.apple.com/pt-br/HT202039";
    };
    readonly youtubeMusic: {
        readonly patterns: readonly ["youtube music", "youtube premium", "google*youtube"];
        readonly category: "music";
        readonly cancelUrl: "https://www.youtube.com/paid_memberships";
    };
    readonly xboxGamePass: {
        readonly patterns: readonly ["xbox", "game pass", "microsoft*xbox"];
        readonly category: "gaming";
        readonly cancelUrl: "https://account.microsoft.com/services/";
    };
    readonly playstationPlus: {
        readonly patterns: readonly ["playstation", "psn", "ps plus"];
        readonly category: "gaming";
        readonly cancelUrl: "https://www.playstation.com/pt-br/support/store/";
    };
    readonly nintendoOnline: {
        readonly patterns: readonly ["nintendo"];
        readonly category: "gaming";
        readonly cancelUrl: "https://accounts.nintendo.com";
    };
    readonly steam: {
        readonly patterns: readonly ["steam", "valve"];
        readonly category: "gaming";
        readonly cancelUrl: "https://store.steampowered.com/account/";
    };
    readonly adobe: {
        readonly patterns: readonly ["adobe", "creative cloud"];
        readonly category: "software";
        readonly cancelUrl: "https://account.adobe.com/plans";
    };
    readonly microsoft365: {
        readonly patterns: readonly ["microsoft 365", "office 365", "ms 365", "microsoft*office"];
        readonly category: "software";
        readonly cancelUrl: "https://account.microsoft.com/services/";
    };
    readonly dropbox: {
        readonly patterns: readonly ["dropbox"];
        readonly category: "cloud";
        readonly cancelUrl: "https://www.dropbox.com/account/plan";
    };
    readonly googleOne: {
        readonly patterns: readonly ["google one", "google storage", "google*one"];
        readonly category: "cloud";
        readonly cancelUrl: "https://one.google.com/settings";
    };
    readonly icloud: {
        readonly patterns: readonly ["icloud", "apple*icloud"];
        readonly category: "cloud";
        readonly cancelUrl: "https://support.apple.com/pt-br/HT207594";
    };
    readonly uol: {
        readonly patterns: readonly ["uol", "folha", "uol*"];
        readonly category: "news";
        readonly cancelUrl: "https://conta.uol.com.br/";
    };
    readonly estadao: {
        readonly patterns: readonly ["estadao", "estadão"];
        readonly category: "news";
        readonly cancelUrl: "https://assinatura.estadao.com.br/";
    };
    readonly globo: {
        readonly patterns: readonly ["o globo", "oglobo"];
        readonly category: "news";
        readonly cancelUrl: "https://assinatura.oglobo.com.br/";
    };
    readonly smartFit: {
        readonly patterns: readonly ["smart fit", "smartfit"];
        readonly category: "fitness";
        readonly cancelUrl: "Compareça presencialmente à unidade";
    };
    readonly gympass: {
        readonly patterns: readonly ["gympass", "wellhub"];
        readonly category: "fitness";
        readonly cancelUrl: "https://wellhub.com/pt-br/";
    };
    readonly totalpass: {
        readonly patterns: readonly ["totalpass"];
        readonly category: "fitness";
        readonly cancelUrl: "https://www.totalpass.com.br/";
    };
    readonly ifood: {
        readonly patterns: readonly ["ifood", "ifood*club"];
        readonly category: "food";
        readonly cancelUrl: "https://www.ifood.com.br/clube";
    };
    readonly rappi: {
        readonly patterns: readonly ["rappi", "rappi*"];
        readonly category: "food";
        readonly cancelUrl: "Cancelar pelo app Rappi";
    };
    readonly uber: {
        readonly patterns: readonly ["uber", "uber*"];
        readonly category: "transport";
        readonly cancelUrl: "https://help.uber.com/";
    };
    readonly ninetynineNine: {
        readonly patterns: readonly ["99", "99app", "99*"];
        readonly category: "transport";
        readonly cancelUrl: "Cancelar pelo app 99";
    };
    readonly duolingo: {
        readonly patterns: readonly ["duolingo"];
        readonly category: "education";
        readonly cancelUrl: "https://www.duolingo.com/settings/subscription";
    };
    readonly coursera: {
        readonly patterns: readonly ["coursera"];
        readonly category: "education";
        readonly cancelUrl: "https://www.coursera.org/account-settings";
    };
    readonly alura: {
        readonly patterns: readonly ["alura"];
        readonly category: "education";
        readonly cancelUrl: "https://www.alura.com.br/minha-conta";
    };
    readonly linkedin: {
        readonly patterns: readonly ["linkedin", "lnkd"];
        readonly category: "other";
        readonly cancelUrl: "https://www.linkedin.com/psettings/manage-subscription";
    };
    readonly canva: {
        readonly patterns: readonly ["canva"];
        readonly category: "software";
        readonly cancelUrl: "https://www.canva.com/settings/billing";
    };
};
export type KnownSubscriptionKey = keyof typeof knownSubscriptions;
//# sourceMappingURL=index.d.ts.map