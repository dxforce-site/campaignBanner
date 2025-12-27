import { LightningElement, api, wire } from 'lwc';
import getProductFamilies from '@salesforce/apex/CpeDynamicController.getProductFamilies';

export default class ProductFamilySelector extends LightningElement {
    @api value;
    @api label;
    options;
    error;

    // Apexからカテゴリ一覧を取得
    @wire(getProductFamilies)
    wiredProductFamilies({ error, data }) {
        if (data) {
            this.options = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
        }
    }

    handleChange(event) {
        // 選択されたカテゴリ名をBuilderに通知
        this.dispatchEvent(new CustomEvent('valuechange', {
            detail: { value: event.detail.value }
        }));
    }
}