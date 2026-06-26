function createSpeakerNominationForm() {
  const form = FormApp.create("本気のリーダーの朝会｜登壇者 自薦・他薦フォーム");

  form.setDescription(
    "本気のリーダーの朝会では、「次の誰かのために」という理念のもと、北海道で本気で挑戦している方、若者に想いを届けたい方の登壇候補を募集しています。自薦・他薦どちらでも構いません。いただいた内容は運営委員会で確認し、登壇依頼の参考にさせていただきます。"
  );
  form.setCollectEmail(true);
  form.setConfirmationMessage("ご推薦ありがとうございます。運営委員会で確認し、必要に応じてご連絡します。");

  form.addSectionHeaderItem().setTitle("1. 推薦区分");
  form.addMultipleChoiceItem()
    .setTitle("推薦区分")
    .setChoiceValues(["自薦", "他薦"])
    .setRequired(true);
  form.addTextItem().setTitle("推薦者の氏名").setRequired(true);
  form.addTextItem().setTitle("推薦者の連絡先メールアドレス").setRequired(true);
  form.addTextItem().setTitle("推薦者の所属・肩書").setRequired(false);

  form.addSectionHeaderItem().setTitle("2. 候補者情報");
  form.addTextItem().setTitle("候補者氏名").setRequired(true);
  form.addTextItem().setTitle("所属・会社名・団体名").setRequired(true);
  form.addTextItem().setTitle("肩書・役割").setRequired(true);
  form.addTextItem().setTitle("活動エリア").setRequired(true);
  form.addTextItem().setTitle("Webサイト / SNS URL").setRequired(false);
  form.addTextItem().setTitle("候補者の連絡先（わかる範囲で）").setRequired(false);

  form.addSectionHeaderItem().setTitle("3. 登壇してほしい理由");
  form.addParagraphTextItem().setTitle("どんな挑戦をしている人ですか？").setRequired(true);
  form.addParagraphTextItem().setTitle("朝会で話してほしいテーマは何ですか？").setRequired(true);
  form.addParagraphTextItem().setTitle("若者に届けてほしいメッセージは何ですか？").setRequired(true);
  form.addParagraphTextItem().setTitle("本気のリーダーの朝会との親和性").setRequired(false);
  form.addMultipleChoiceItem()
    .setTitle("過去に朝会へ登壇したことがありますか？")
    .setChoiceValues(["ある", "ない", "わからない"])
    .setRequired(false);

  form.addSectionHeaderItem().setTitle("4. 登壇条件");
  form.addTextItem().setTitle("登壇可能そうな時期").setRequired(false);
  form.addMultipleChoiceItem()
    .setTitle("登壇形式")
    .setChoiceValues(["現地", "オンライン", "どちらでも可能", "わからない"])
    .setRequired(false);
  form.addMultipleChoiceItem()
    .setTitle("運営から連絡してもよいですか？")
    .setChoiceValues(["はい", "いいえ"])
    .setRequired(true);
  form.addParagraphTextItem().setTitle("補足・伝えておきたいこと").setRequired(false);

  Logger.log("編集URL: " + form.getEditUrl());
  Logger.log("回答URL: " + form.getPublishedUrl());
}
