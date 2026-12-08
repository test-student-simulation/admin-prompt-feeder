export type Params = {
    setup: string // グループ1で使うセットアップ用プロンプトのファイル名（.md は付けない）
    prompt: string // グループ2で使うプロンプトのファイル名（.md は付けない）
    project: string // 学生が作るプロジェクト名
}

export type ParamsResult =
    | { ok: true; params: Params }
    | { ok: false; error: string }

// 英数字・ハイフン・アンダースコアだけを許可する（../ などでほかの場所を読ませないため）
const NAME_PATTERN = /^[A-Za-z0-9_-]+$/

export function getParams(): ParamsResult {
    const search = new URLSearchParams(window.location.search)
    const setup = search.get('setup') ?? ''
    const prompt = search.get('prompt') ?? ''
    const project = search.get('project') ?? ''

    if (!setup || !prompt || !project) {
        return {
            ok: false,
            error:
                `URLに setup・prompt・project をすべて指定してください。\n` +
                `\n` +
                `05 リアルタイム映像配信アプリの作成\n` +
                `?setup=vite-setup&prompt=peerjs-practice&project=peerjs-practice\n` +
                `\n` +
                `07 Geminiを使った質問応答アプリの作成\n` +
                `?setup=next-setup&prompt=gemini-practice&project=gemini-practice\n` +
                `\n` +
                `09 Supabaseによるログイン管理アプリの作成\n` +
                `?setup=next-setup&prompt=supabase-practice&project=supabase-practice\n` +
                `\n` +
                `11 Stripeによる決済アプリの作成\n` +
                `?setup=next-setup&prompt=stripe-practice&project=stripe-practice\n`
        }
    }
    if (!NAME_PATTERN.test(setup) || !NAME_PATTERN.test(prompt) || !NAME_PATTERN.test(project)) {
        return {
            ok: false,
            error: 'setup・prompt・project には、英数字・ハイフン（-）・アンダースコア（_）だけが使えます。',
        }
    }
    return { ok: true, params: { setup, prompt, project } }
}