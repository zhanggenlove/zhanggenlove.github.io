var e=`[zhanggenlove@gmail.com](mailto:zhanggenlove@gmail.com)`,t=`https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`,n=`https://www.apple.com/legal/privacy/`,r=`https://haveibeenpwned.com/Privacy`,i={privacy:{en:`## Solux Pass Privacy Policy

**Effective December 15, 2026**

This policy covers Solux Pass by Gen Zhang on iPhone and iPad, the Mac test version, and the AutoFill and Safari extensions. Features vary by platform and version. You do not need a Solux account. We do not operate a server that receives your vault, sell your data or use advertising or cross-app tracking SDKs.

### What stays on your device

Passwords, passkeys, verification secrets, notes, cards, custom fields and other vault records are encrypted on the device using AES-256-GCM. Solux Pass derives a key from your master password to protect the vault key. Your recovery key provides a separate way to regain access. We cannot read your vault or recover either secret for you.

If you enable Face ID or Touch ID, the device Keychain protects an unlock key. The operating system checks your biometrics. We never receive your face or fingerprint. On iPhone and iPad the camera is used with permission to scan QR codes locally. You can revoke these permissions in device settings. App preferences, usage counters for review prompts, local history and Pro settings are held on the device.

### AutoFill and Safari

The app and its extensions share local storage and Keychain access. With AutoFill enabled, the operating system uses an index to suggest logins. It can include domains, usernames, labels, record IDs and passkey credential IDs and user handles. The index excludes passwords, verification code secrets and passkey private keys. When you fill a credential, the destination app or site receives the selected information. For a passkey, the site receives a signed response and the private key stays in the vault.

**iOS and iPadOS 1.0.** Safari uses the active page’s host and form fields to find and fill logins. Temporary Keychain access may continue after automatic lock until its separate timer ends. Manual locking revokes it. With clipboard clearing enabled, the system expires passwords copied in the app after your chosen interval, 90 seconds by default.

**Test builds for iOS and iPadOS 1.0.1 and Mac 1.0.0.** The Safari extension checks the host and port of the active HTTPS page you authorize and uses its form fields for filling. On Mac you can also save or update a login yourself. The extension does not monitor typing in the background. A site can read values filled into its forms. Check the address first.

In these test builds, each temporary Safari authorization lasts up to 120 seconds. Only the original unlocked session can renew it. Locking revokes access. If the app quits unexpectedly, access may last until expiry or the next launch.

The test builds copy passwords to this device only. The default clearing interval is 30 seconds. Existing preferences may differ. On iPhone and iPad the system handles expiry. On Mac the running app clears its own copy, so an unexpected exit may prevent clearing. This cannot remove information that another app has already read or stored.

### Optional iCloud sync

New vaults start with sync off. If you enable sync, Solux Pass encrypts the snapshot before sending it to your private iCloud database through Apple CloudKit. Apple can process account and connection information, size and modification time. The vault header includes identifiers, salt, key derivation settings and wrapped keys. The app never uploads your master password or recovery key in plain text.

Turning sync off leaves the cloud copy in place. A write already sent may finish. Apple manages iPhone and iPad device backups separately. Older copies in iCloud Drive, exported files and other devices are also separate. See [Apple’s privacy policy](${n}).

### Security checks and online services

- Weak and reused password checks run locally. When you request a breach check, Solux Pass sends only the first five hexadecimal characters of each SHA-1 password hash to [Pwned Passwords](${r}). It compares the returned candidates on the device. The service receives the prefix and network metadata such as your IP address, without your username, password or complete hash.
- Apple processes purchases, restores, ratings and App Store reviews. StoreKit returns products and signed transaction details so the app can verify Pro access. We do not receive your payment card details. If you use TestFlight, Apple processes test activity, crash reports and feedback and may share them with the developer. Remove personal data from reports and screenshots before sending.
- On iPhone or iPad, opening More Apps may send a developer identifier and regional storefront code to Apple to retrieve listings and icons. MoreAppsKit caches the catalog locally. These requests carry ordinary network information and no vault data.
- Sharing the app opens the system share sheet with the App Store link. The recipient or service you choose processes what you send. External links, including [our website](/en/privacy), have their own policies.

### Backups, retention and deletion

All three platforms support CSV import and encrypted backup import and export. iPhone and iPad also offer CSV export. CSV files may contain readable passwords and verification secrets. Prefer encrypted backups and protect all copies, including your source files.

Older versions of deleted items may remain in local history. On iPhone and iPad, empty Recently Deleted and clear encrypted history separately. Erasing the local vault there removes its files and local history and clears extension access. The Mac test version has no equivalent vault erasure control. Other devices, cloud copies and exports remain. Manage iCloud data and device backups through Apple and delete independent copies at their storage locations.

### Contact, choices and updates

If you send feedback, we receive your email address, the subject (which may include the app version) and the text and attachments you choose to send. We use this information to respond, resolve issues and meet legal obligations. We keep it only as long as needed for those purposes. Email and online services may process data outside your region. **Never send passwords, recovery keys, verification codes or vault files.**

For access, correction, deletion or other rights available where you live, email ${e}. We can act on correspondence we hold. You control the vault data on your devices and iCloud. You may contact your local data protection authority. The app is not directed at children and we do not knowingly collect their personal information. Contact us if a child has sent personal information. We will post changes here with a new effective date and provide any notice or choices required by law.`,zh:`## Solux Pass 隐私政策

**生效日期为 2026 年 12 月 15 日**

本政策适用于 Gen Zhang 开发的 Solux Pass 的 iPhone 和 iPad 版、Mac 测试版，以及自动填充和 Safari 扩展。具体功能因平台和版本而异。你不需要注册 Solux 账户。我们没有用于接收保险库的服务器，不出售你的数据，也不使用广告或跨应用跟踪 SDK。

### 设备上的数据

密码、通行密钥、验证码设置密钥、笔记、卡片、自定义字段等记录在设备上使用 AES-256-GCM 加密。应用从主密码派生密钥来保护保险库密钥。恢复密钥提供另一种恢复访问的方式。我们无法读取保险库，也无法替你找回主密码或恢复密钥。

如果你开启 Face ID 或触控 ID，系统钥匙串会保护用于解锁的密钥。生物识别由系统完成，我们不会收到面部或指纹数据。在 iPhone 和 iPad 上，相机仅在授权后用于本机扫描二维码。你可以在系统设置里撤销权限。偏好设置、评分提示所用的计数、本机历史和 Pro 设置保存在设备上。

### 自动填充与 Safari

应用及其扩展共享本机存储和钥匙串访问权限。启用自动填充后，系统通过凭据索引推荐登录项。索引可能包含域名、用户名、标签、记录标识，以及通行密钥的凭据标识和用户标识，不包含密码、动态验证码密钥或通行密钥私钥。确认填充后，目标应用或网站会收到所选信息。使用通行密钥时，网站收到签名响应，私钥留在保险库内。

**iOS 和 iPadOS 1.0 正式版**。Safari 扩展利用当前网页的域名与表单字段匹配并填入登录信息。自动锁定后，临时钥匙串授权可能持续到独立计时结束。手动锁定会结束授权。启用剪贴板自动清除时，系统按设定时间清除应用复制的密码，默认 90 秒。

**iOS 和 iPadOS 1.0.1、Mac 1.0.0 测试版**。Safari 扩展检查你授权的当前 HTTPS 页面的域名与端口，利用表单字段完成填充。Mac 版还支持手动保存或更新登录信息。扩展不会在后台监听网页输入。网站可读取已填入表单的值，请先核对网址。

测试版中，Safari 每次临时授权最长 120 秒，仅原解锁会话有效时可以续期。应用锁定会撤销授权。如果应用异常退出，授权可能在到期或下次启动时才失效。

测试版仅将密码复制到本机剪贴板，默认 30 秒后清除。实际时间取决于已保存的偏好设置。iPhone 和 iPad 由系统处理到期清除。Mac 由运行中的应用清理自己复制的内容，异常退出时可能无法按时清理。其他应用已读取或保存的内容无法追回。

### 可选的 iCloud 同步

新建保险库默认关闭同步。开启后，Solux Pass 在设备上加密快照，再通过 Apple CloudKit 发送到你的 iCloud 私有数据库。Apple 可以处理账户和连接信息、记录大小及修改时间。保险库头包含标识、盐值、密钥派生参数和经过加密封装的密钥。应用不会上传主密码或恢复密钥原文。

关闭同步会保留云端副本，已经发送的写入仍可能完成。iCloud 设备备份由系统单独管理。旧版 iCloud 云盘文件、导出文件和其他设备的副本也相互独立。详情请参阅 [Apple 隐私政策](${n})。

### 安全检查与网络服务

- 弱密码和重复密码检查在本机完成。主动检查泄露时，应用将密码 SHA-1 哈希的前五个十六进制字符去重后发送到 [Pwned Passwords](${r})，在本机比对返回的候选结果。服务可收到前缀和 IP 地址等网络信息，不会收到用户名、密码或完整哈希。
- Apple 处理购买、恢复购买、评分与 App Store 评论。StoreKit 会返回商品与签名交易信息，供应用验证 Pro 权益。我们不会收到你的支付卡信息。如果使用 TestFlight，Apple 会处理测试活动、崩溃报告和反馈，并可能与开发者共享。请在发送报告和截图前移除个人信息。
- 在 iPhone 或 iPad 上打开「更多应用」时，应用可能向 Apple 发送开发者标识与商店地区代码来获取应用列表及图标。MoreAppsKit 会在本机缓存列表。请求包含常规网络信息，不携带保险库内容。
- 分享应用时，系统分享面板会带上 App Store 链接。你选择的接收方或服务会处理你发送的内容。外部链接及[我们的网站](/zh/privacy)各自适用相应的隐私政策。

### 备份、保留与删除

三个平台均支持导入 CSV、导入和导出加密备份。iPhone 和 iPad 版还可导出 CSV。CSV 可能含有明文密码和验证码设置密钥。建议优先使用加密备份，妥善管理所有文件，包括导入时使用的原件。

本机历史可能保留已删除项目的旧版本。在 iPhone 和 iPad 上，可分别清空「最近删除」和加密历史。清除本机保险库会移除该设备上的库文件与历史记录，并撤销扩展访问授权。Mac 测试版尚无相同的整库清除入口。其他设备、云端和导出文件仍会保留。请通过 Apple 管理 iCloud 数据和设备备份，并在各存储位置删除独立副本。

### 联系方式、个人权利与更新

如果你发送反馈，我们会收到邮箱地址、主题（可能含应用版本）以及你选择发送的正文和附件，仅用于回复、处理问题或履行法定义务，并仅在这些目的所需的期限内保留。邮件和在线服务可能在你所在地区以外处理信息。**请勿发送密码、恢复密钥、验证码或保险库文件。**

如需行使所在地法律赋予的查阅、更正、删除等权利，请联系 ${e}。我们可以处理所持有的邮件信息。设备和 iCloud 里的保险库由你管理。你也可以向当地主管机关投诉。本应用不专门面向儿童，我们不会故意收集儿童个人信息。若儿童向我们发送了个人信息，请联系我们。政策更新时，我们会在本页公布内容和新的生效日期，并依法提供必要的通知和选择。`,ja:`## Solux Pass プライバシーポリシー

**2026年12月15日施行**

本ポリシーは Gen Zhang が開発した Solux Pass の iPhone・iPad 版、Mac テスト版、自動入力および Safari の機能拡張に適用されます。機能は端末やバージョンによって異なります。Solux 専用アカウントは不要です。開発者は保管庫を受け取るサーバーを運営していません。情報を販売せず、広告やアプリ横断の追跡用 SDK も使用しません。

### 端末上の情報

パスワード、パスキー、認証用の秘密情報、メモ、カード、カスタム項目などを端末で AES-256-GCM により暗号化します。マスターパスワードから導出した鍵で保管庫の鍵を保護します。復旧キーでもアクセスを回復できます。開発者が保管庫を読んだり、マスターパスワードや復旧キーを再発行したりすることはできません。

Face ID や Touch ID を有効にすると、端末のキーチェーンが解除用の鍵を保護します。生体認証は OS が行い、顔や指紋の情報は開発者に届きません。iPhone と iPad では、カメラは許可を得て端末で QR コードを読み取るために使います。許可は端末の設定で取り消せます。環境設定、評価依頼用の利用回数、履歴、Pro 設定は端末に保存します。

### 自動入力と Safari

本アプリと機能拡張はローカルストレージとキーチェーンへのアクセスを共有します。自動入力を有効にすると、OS が候補の表示に使う索引にドメイン、ユーザ名、ラベル、記録の識別子、パスキーの認証情報 ID やユーザーハンドルが含まれる場合があります。パスワード、確認コード生成用の秘密鍵、パスキーの秘密鍵は含まれません。入力を実行すると選択した情報が相手のアプリやサイトに渡ります。パスキーでは署名済みの応答を送り、秘密鍵は保管庫に残ります。

**iOS・iPadOS 1.0 正式版**。Safari 機能拡張は表示中のページのホスト名とフォームを使ってログイン情報を照合、入力します。自動ロック後も一時的なキーチェーン認証が独自の期限まで続く場合があります。手動でロックすると認証を解除します。自動消去が有効な場合、アプリでコピーしたパスワードは設定した時間（初期設定は90秒）で OS が消去します。

**iOS・iPadOS 1.0.1、Mac 1.0.0 テスト版**。Safari 機能拡張は、利用者が許可した表示中の HTTPS ページのホスト名とポートを照合し、フォームの項目を使って入力します。Mac では手動でログイン情報を保存、更新することもできます。バックグラウンドで入力を監視しません。フォームの値はサイトが読み取れるため、入力前にアドレスを確認してください。

テスト版では、Safari の一時的な認証は1回につき最長120秒で、元のロック解除セッションが有効な間だけ更新できます。アプリをロックすると認証を取り消します。異常終了時には期限切れまたは次回起動まで有効な場合があります。

テスト版ではパスワードをこの端末のクリップボードだけにコピーします。初期設定では30秒後に消去します。保存済みの設定によって時間は異なります。iPhone と iPad では OS が消去します。Mac では起動中のアプリが自分でコピーした内容を消去するため、異常終了時には消去できない場合があります。他のアプリがすでに読み取ったり保存したりした情報は取り消せません。

### 任意の iCloud 同期

新しい保管庫では初期状態で同期はオフです。有効にすると、端末でスナップショットを暗号化し、Apple の CloudKit を通じてご自身の iCloud の非公開データベースに送信します。Apple はアカウントや接続に関する情報、データの大きさ、変更日時を処理できます。保管庫のヘッダーには識別子、ソルト、鍵導出の設定、暗号化した鍵が含まれます。マスターパスワードや復旧キーを平文で送信することはありません。

同期をオフにしてもクラウドのコピーは残り、送信済みの書き込みは完了することがあります。端末の iCloud バックアップは OS が別途管理します。以前の iCloud Drive ファイル、書き出したデータ、他の端末のコピーも別に残ります。[Apple のプライバシーポリシー](${n})をご覧ください。

### 安全性の確認とオンラインサービス

- 弱いパスワードや使い回しの判定は端末で行います。漏えいチェックを実行すると、パスワードの SHA-1 ハッシュの先頭5桁の16進文字を重複を除いて [Pwned Passwords](${r}) に送り、候補を端末で照合します。サービスは先頭部分や IP アドレスなどを受け取ります。ユーザ名、パスワード、完全なハッシュは送信しません。
- 購入、購入の復元、評価、App Store のレビューは Apple が処理します。StoreKit から受け取った商品と署名付き取引情報で Pro の利用資格を確認します。決済カードの情報は開発者には届きません。 TestFlight を利用する場合、Apple はテストの利用状況、クラッシュレポートやフィードバックを処理し、開発者と共有することがあります。報告や添付画像から個人情報を取り除いてから送信してください。
- iPhone または iPad で「その他のアプリ」を開くと、アプリ一覧とアイコンの取得のため、開発者の識別子とストアの地域コードを Apple に送る場合があります。MoreAppsKit が一覧を端末に一時保存します。通信には通常の接続情報が伴いますが、保管庫の内容は含みません。
- アプリの共有ではシステムの共有シートに App Store のリンクを渡します。選んだ宛先やサービスが送信内容を処理します。外部リンクや[当サイト](/ja/privacy)には各自のポリシーが適用されます。

### バックアップ、保存と削除

各プラットフォームで CSV の読み込みと暗号化バックアップの読み込み、書き出しができます。iPhone と iPad では CSV の書き出しもできます。CSV には平文のパスワードや確認コードの設定用秘密鍵が含まれることがあります。暗号化バックアップを優先し、読み込み元のファイルを含めて大切に保管してください。

削除した項目も端末の履歴に残る場合があります。iPhone と iPad では「最近削除した項目」と暗号化した履歴を別々に消去できます。端末の保管庫を消去すると、その端末の保管庫ファイルと履歴を削除し、機能拡張の認証を解除します。Mac テスト版には同じ一括消去機能はありません。他の端末、クラウド、書き出したファイルは残ります。iCloud のデータや端末のバックアップは Apple の設定で管理し、個別のコピーは各保存先で削除してください。

### お問い合わせ、権利と変更

メールを送信すると、メールアドレス、件名（アプリのバージョンが含まれる場合があります）、ご自身が選んだ本文と添付ファイルが届きます。返信、問題解決、法的義務の履行に必要な範囲と期間に限って利用、保存します。メールやオンラインサービスは国外で情報を処理する場合があります。**パスワード、復旧キー、確認コード、保管庫ファイルを送らないでください。**

開示、訂正、削除など地域の法律に基づく権利については ${e} にご連絡ください。当方が対応できるのは保有する連絡内容などです。端末と iCloud の保管庫はご自身で管理します。地域の監督機関に申し立てることもできます。本アプリは子どもを対象としたものではなく、子どもの個人情報を故意に収集しません。お子様が個人情報を送信した場合はご連絡ください。変更は新しい施行日とともにこのページで公表し、法令に基づき必要な通知や選択肢を提供します。`},terms:{en:`## Solux Pass Terms of Service

**Effective December 15, 2026**

These terms cover Solux Pass, its extensions and Solux Pro, provided by Gen Zhang. Read them and the [privacy policy](/en/app/solux-pass/privacy) before use. If you cannot legally agree on your own, ask a parent or guardian for permission and assistance. The iOS and iPadOS 1.0.1 and Mac 1.0.0 builds are in testing. Features may change. Use a separate test account with sample data.

### License and permitted use

The app is licensed under [Apple’s Standard EULA](${t}). These terms supplement that license and do not replace it or limit mandatory rights. You keep your rights to your records. Use the app lawfully on supported devices and only for credentials and data you may manage. Do not attempt unauthorized access or misuse another person’s information. The app, its design and artwork belong to their respective rights holders.

### Free access and Solux Pro

- The free version allows 10 items with a nonempty primary password across all vaults. Archived items count. Recently deleted items do not. If a sync or an existing vault puts you above the limit, you can still view, edit and export existing records. Adding more passwords may require freeing space or unlocking Pro.
- Solux Pro is a non-consumable, one-time purchase for lifetime access to Pro in Solux Pass. The US base price is US$3.99. Apple displays the applicable price, currency and taxes before confirmation. There is no subscription or recurring charge.
- Pro lifts the password limit, the main benefit in the Mac test version. On iPhone and iPad it also includes smart groups, batch organization, templates and version comparisons. Personal Pro settings on those devices are local and support separate encrypted export. Device storage, system requirements and sync size limits still apply.
- Apple bills your App Store account. Use the same purchasing account to restore access on a compatible device. Cross-platform restoration depends on Apple making the product available for that account and platform. TestFlight purchases are for testing only. Backups and iCloud sync do not transfer purchase rights. Request a refund through [Apple](https://reportaproblem.apple.com/). If Apple refunds or revokes the purchase, free limits may apply again. This does not delete existing vault records.

### Protecting and recovering your records

Choose a strong, unique master password. Keep the recovery key separately and maintain tested, encrypted backups. Do not share these secrets with support. Losing access to both secrets can permanently prevent recovery. Biometric unlocking depends on the device and may become unavailable. An unsaved draft may be lost if the app closes. Removing the local vault or replacing data can cause irreversible loss.

**Test builds only.** New master passwords need at least 12 characters. We recommend 16 or more. You can still open older vaults and backups with their original passwords.

In these builds, resetting a forgotten master password with a recovery key also replaces that recovery key. Save the new key separately. An emergency reset replaces the data key, master password and recovery key together. Sync and make an encrypted backup first. Devices with unsynced edits may have to pause before rejoining. Preserve those local copies. A reset cannot recall old backups, offline copies or exposed credentials. If you suspect exposure, revoke sessions and replace passwords, verification secrets and passkeys at each affected service.

Check the destination before using Safari, AutoFill, the clipboard or file sharing. CSV files can contain readable secrets. Saving a login in the Mac extension does not submit forms or change the account at the website.

### Sync and third-party services

iCloud sync is optional. Changes, including deletions and restoring older versions, can reach other devices. Check for conflicts before proceeding. Sync is not an independent backup. Network failures, storage limits or account changes can interrupt it. Apple, websites you sign in to and optional services such as Pwned Passwords have their own terms. Password checks can miss threats and cannot guarantee that an account is safe.

### Updates, ending use and responsibility

You may stop using the app at any time. Export any records you need before deleting local data. Cloud and exported copies must be managed separately. We may update the app for compatibility, security and legal reasons. We will post revised terms here, date them and give any further notice required by law.

No software can guarantee uninterrupted use, perfect protection or successful recovery in every case. The warranties, liability rules and dispute provisions of Apple’s Standard EULA and applicable law apply. Your mandatory consumer rights, remedies and access to competent courts remain unchanged. For questions, technical support or disputes, contact Gen Zhang at ${e} or see [Solux Pass support](/en/app/solux-pass#support).`,zh:`## Solux Pass 服务条款

**生效日期为 2026 年 12 月 15 日**

本条款适用于 Gen Zhang 提供的 Solux Pass、相关扩展和 Solux Pro。使用前请阅读本条款与[隐私政策](/zh/app/solux-pass/privacy)。如果你依法无法独立同意本条款，请在父母或监护人的同意和帮助下使用。 iOS 和 iPadOS 1.0.1、Mac 1.0.0 仍在测试，功能可能调整。请使用独立测试账户和虚构数据。

### 许可与使用范围

本应用适用 [Apple 标准最终用户许可协议](${t})。本条款补充该许可，不取代该许可，也不限制依法不可排除的权利。你保留对自己记录的权利。请在受支持的设备上合法使用本应用，只管理有权处理的凭据和数据。请勿尝试未经授权的访问或滥用他人信息。应用、设计与插图的知识产权归各自权利人所有。

### 免费版与 Solux Pro

- 免费版所有保险库合计可保存 10 个主密码字段非空的项目。归档项目计入，最近删除的项目不计入。若已有数据或同步结果超出上限，你仍可查看、编辑和导出已有记录。新增密码可能需要先释放额度或解锁 Pro。
- Solux Pro 是一次性购买的非消耗型内购，在 Solux Pass 中终身解锁 Pro。美国区基准价为 3.99 美元，实际价格、币种和税费以 Apple 购买确认页显示为准。没有订阅或自动续费。
- Pro 解除密码数量限制，这是 Mac 测试版的主要权益。iPhone 和 iPad 版另提供智能分组、批量整理、个人模板和历史版本对比等功能，其个人 Pro 设置保存在本机，可单独加密导出。设备容量、系统要求和同步大小限制仍然适用。
- 由 Apple 通过 App Store 账户收费。使用原购买账户，可在兼容设备上恢复购买。跨平台恢复取决于 Apple 在目标平台提供的商品和账户购买记录。TestFlight 测试购买不会转为正式购买。备份和 iCloud 同步不会转移购买权益。退款请向 [Apple](https://reportaproblem.apple.com/) 申请。若 Apple 退款或撤销交易，应用可能恢复免费版限制，已有保险库记录不会因此被删除。

### 数据保护与恢复

请设置强度足够且独立的主密码，将恢复密钥分开保存，并定期制作和验证加密备份。不要向客服提供这些秘密。若主密码与恢复密钥均不可用，数据可能永久无法恢复。生物识别解锁依赖设备，可能失效。应用关闭时可能丢失未保存的草稿。清除本机保险库或覆盖数据可能造成不可逆的损失。

**仅适用于上述测试版**。新设主密码至少需要 12 个字符，建议 16 个字符以上。旧库和历史备份仍可用原密码打开。

测试版用恢复密钥重设主密码时会同时更换恢复密钥，请单独保存新密钥。紧急重置会同时更换数据密钥、主密码和恢复密钥。请先完成同步并制作加密备份。有未同步编辑的旧设备可能暂停重新加入，请保留本机副本。重置无法撤回旧备份、离线副本或已泄露的信息。如怀疑泄露，请逐一到相关服务撤销登录会话，并更换密码、验证码密钥和通行密钥。

使用 Safari、自动填充、剪贴板或文件分享前，请核对接收方。CSV 可能含有明文敏感数据。在 Mac 扩展中保存登录信息不会提交网站表单或更改网站账号。

### 同步与第三方服务

iCloud 同步可按需开启。删除记录或恢复旧版本等操作可能影响其他设备，请先核对同步冲突。同步不能代替独立备份，网络异常、存储空间不足或账户变化都可能导致中断。Apple、你登录的网站及可选的 Pwned Passwords 等服务适用各自的条款。密码检查可能遗漏风险，不能保证账户安全。

### 更新、停止使用与责任

你可随时停止使用。删除本机数据前，请先导出需要的记录。云端及导出副本需另行管理。我们可能因兼容性、安全性或法律要求更新应用。条款更新时，将在本页标明日期并发布修订内容，依法提供进一步通知。

任何软件都无法保证服务永不中断、数据绝对安全或始终能够恢复。保证、责任及争议解决适用 Apple 标准最终用户许可协议和相关法律。你依法享有的强制性消费者权益、救济措施和向有管辖权法院寻求救济的权利不受影响。如需咨询、技术支持或处理争议，请通过 ${e} 联系 Gen Zhang，或访问 [Solux Pass 支持页面](/zh/app/solux-pass#support)。`,ja:`## Solux Pass 利用規約

**2026年12月15日施行**

本規約は Gen Zhang が提供する Solux Pass、関連する機能拡張および Solux Pro に適用されます。ご利用の前に本規約と[プライバシーポリシー](/ja/app/solux-pass/privacy)をご確認ください。ご自身で法的に同意できない場合は、親権者など法定代理人の同意と支援を得てご利用ください。 iOS・iPadOS 1.0.1、Mac 1.0.0 はテスト中のため、機能が変わることがあります。テスト専用アカウントとサンプルデータをお使いください。

### ライセンスと利用範囲

本アプリには [Apple の標準使用許諾契約（EULA）](${t}) が適用されます。本規約は同契約を補足するもので、同契約に取って代わったり、法律上制限できない権利を制限したりするものではありません。ご自身の記録に関する権利は利用者に帰属します。対応端末で法令に従い、管理する権限のある認証情報やデータに限ってお使いください。不正アクセスや他人の情報の悪用を禁止します。アプリ、デザイン、イラストの権利は各権利者に帰属します。

### 無料版と Solux Pro

- 無料版では、主なパスワード欄に値が入った項目を全保管庫で合計10件まで保存できます。アーカイブ済みの項目を含み、「最近削除した項目」は含みません。既存のデータや同期により上限を超えても、保存済みの記録の閲覧、編集、書き出しは可能です。新規追加には空き枠の確保または Pro の購入が必要な場合があります。
- Solux Pro は一度の購入で Solux Pass の Pro 機能を期限なく利用できる非消耗型のアプリ内課金です。米国での基準価格は3.99米ドルです。実際の価格、通貨、税金は Apple の購入確認画面をご確認ください。定期購入や自動更新はありません。
- Pro ではパスワードの件数制限がなくなります。これが Mac テスト版の主な特典です。iPhone と iPad では、スマートグループ、一括整理、独自のテンプレート、履歴の比較も利用でき、端末に保存した個人用の Pro 設定を別途暗号化して書き出せます。端末容量、システム要件、同期サイズの制限は引き続き適用されます。
- Apple が App Store アカウントに請求します。購入時と同じアカウントを使い、対応端末で購入を復元できます。別のプラットフォームでの復元は、Apple の商品提供状況と購入履歴によります。TestFlight のテスト購入は本番に引き継がれません。バックアップと iCloud 同期では購入資格は移りません。返金は [Apple](https://reportaproblem.apple.com/) に申請してください。返金や取引の取り消しにより無料版の制限に戻る場合がありますが、既存の記録はそれによって削除されません。

### データの保護と復旧

他で使っていない強力なマスターパスワードを設定し、復旧キーを別に保管してください。暗号化バックアップを定期的に作成し、利用できることを確認してください。サポートにも秘密情報を伝えないでください。マスターパスワードと復旧キーを両方失うと、復旧できなくなる可能性があります。生体認証は端末に依存し、利用できなくなることがあります。アプリが終了すると未保存の下書きが失われることがあります。端末の保管庫の消去やデータの上書きは取り消せない場合があります。

**上記テスト版のみ**。新しく設定するマスターパスワードには12文字以上が必要です。16文字以上をおすすめします。従来の保管庫とバックアップは元のパスワードで開けます。

テスト版で復旧キーを使ってマスターパスワードを再設定すると、復旧キーも更新されます。新しいキーを別に保存してください。緊急リセットではデータの暗号鍵、マスターパスワード、復旧キーを同時に変更します。先に同期を済ませ、暗号化バックアップを作成してください。未同期の編集がある端末では再参加が保留になることがあります。端末のコピーを残してください。以前のバックアップやオフラインのコピー、漏えいした情報は回収できません。漏えいの疑いがあれば、各サービスでセッションを取り消し、パスワード、確認コードの秘密鍵、パスキーを更新してください。

Safari、自動入力、貼り付け、ファイル共有の前に相手を確認してください。CSV は秘密情報を平文で含む場合があります。Mac の機能拡張にログイン情報を保存しても、サイトのフォーム送信やアカウント変更は行われません。

### 同期と外部サービス

iCloud 同期は任意です。削除や過去の版の復元も他の端末に反映されることがあります。先に競合の有無を確認してください。同期は独立したバックアップを代替できず、通信障害、容量不足、アカウントの変更などで中断することがあります。Apple、ログイン先のサイト、任意の Pwned Passwords などには各サービスの規約が適用されます。パスワードチェックはリスクを見落とす場合があり、安全を保証するものではありません。

### 更新、利用の終了と責任

利用はいつでも終了できます。端末のデータを削除する前に必要な記録を書き出してください。クラウドや書き出したコピーは別途管理してください。互換性、安全性、法令への対応のため、アプリを更新する場合があります。本規約の変更時は改訂版と日付を本ページに掲載し、法令に基づく通知を行います。

ソフトウェアによる無停止の利用、完全な安全性、すべての状況での復旧は保証できません。保証、責任、紛争解決には Apple の標準使用許諾契約および適用法が適用されます。強行法規に基づく消費者の権利、救済措置、管轄裁判所への申立ての権利は制限されません。ご質問、サポート、紛争に関するご相談は Gen Zhang（${e}）または [Solux Pass サポート](/ja/app/solux-pass#support) へご連絡ください。`}};export{i as soluxPassPolicy};