/**
 * @description LWRサイトのCustom Property Editor (CPE) 用のコントローラークラス
 * Experience Builderの設定画面に動的なデータを提供します。
 */
public with sharing class CpeDynamicController {

    /**
     * @description Product2オブジェクトのFamily（商品ファミリ）ピックリスト値を取得します。
     * LWCのcomboboxで使用できる形式（label, value）で返却します。
     * @return List<Map<String, String>> ラベルとAPI参照名を含むマップのリスト
     */
    @AuraEnabled(cacheable=true)
    public static List<Map<String, String>> getProductFamilies() {
        List<Map<String, String>> options = new List<Map<String, String>>();
        
        try {
            // Product2オブジェクトのFamily項目の定義を取得
            Schema.DescribeFieldResult fieldResult = Product2.Family.getDescribe();
            List<Schema.PicklistEntry> ple = fieldResult.getPicklistValues();
            
            // ピックリスト値をループしてリストに追加
            for(Schema.PicklistEntry entry : ple) {
                if(entry.isActive()) {
                    Map<String, String> option = new Map<String, String>();
                    option.put('label', entry.getLabel());
                    option.put('value', entry.getValue());
                    options.add(option);
                }
            }
        } catch (Exception e) {
            System.debug('Error fetching product families: ' + e.getMessage());
        }

        return options;
    }
}