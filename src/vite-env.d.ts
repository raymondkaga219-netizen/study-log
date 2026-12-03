// 環境変数の型です。.env などで VITE_API_URL を設定すると、APIの場所を変えられます。
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}
