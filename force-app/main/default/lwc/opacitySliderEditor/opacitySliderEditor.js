import { LightningElement, api } from 'lwc';

export default class OpacitySliderEditor extends LightningElement {
    // js-meta.xml で定義されたプロパティの現在値が自動的に渡されます
    @api value;

    // js-meta.xml で定義されたラベルが渡されます
    @api label;

    /**
     * スライダーの値が変更された時の処理
     * @param {Event} event 
     */
    handleChange(event) {
        const newValue = event.detail.value;

        // 値の変更をExperience Builderに通知するカスタムイベントを発火
        // イベント名は必ず 'valuechange' である必要があります
        this.dispatchEvent(new CustomEvent('valuechange', {
            detail: {
                value: newValue
            }
        }));
    }
}