import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

/**
 * CPE (Custom Property Editor) で設定された値を利用するバナーコンポーネント
 */
export default class CampaignBanner extends NavigationMixin(LightningElement) {
    /**
     * オーバーレイの不透明度 (0-100)
     * c/opacitySliderEditor によって設定されます
     */
    @api overlayOpacity = 50;

    /**
     * 遷移対象の商品カテゴリ (Product Family)
     * c/productFamilySelector によって設定されます
     */
    @api targetCategory;

    /**
     * 不透明度に基づいて背景色のスタイル文字列を生成するGetter
     * スライダーの値 (0-100) を alpha値 (0.0-1.0) に変換します
     * @return {String} style string
     */
    get overlayStyle() {
        // 不透明度をCSS変数として渡す
        const alpha = this.overlayOpacity / 100;
        return `--overlay-alpha: ${alpha}`;
    }

    /**
     * ボタンクリック時の遷移処理
     * 設定されたカテゴリに基づいて検索ページやリストページへ遷移します
     */
    handleNavigate() {
        if (!this.targetCategory) {
            // カテゴリが未設定の場合のハンドリング
            console.warn('Category is not set.');
            return;
        }

        // NavigationMixinを使用してページ遷移（実装例）
        // ※実際の実装では、プロジェクトのサイト構造に合わせたPageReferenceを指定してください
        this[NavigationMixin.Navigate]({
            type: 'standard__search',
            attributes: {
                term: this.targetCategory
            }
        });
        
        // 補足: B2B CommerceやLWRの製品リストページへ遷移する場合の例
        // type: 'standard__webPage',
        // attributes: { url: `/category/${this.targetCategory}` }
    }
}