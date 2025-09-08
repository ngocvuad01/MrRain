(function() {
    // --- PHẦN 1: TẠO GIAO DIỆN NGƯỜI DÙNG (HTML & CSS) THEO YÊU CẦU MỚI ---

    if (document.getElementById('card-remover-modal')) {
        document.getElementById('card-remover-modal').remove();
    }

    const styles = `
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700&display=swap');
        #card-remover-modal {
            position: fixed; z-index: 99999; left: 0; top: 0;
            width: 100%; height: 100%;
            background-color: rgba(0,0,0,0.7);
            display: flex; align-items: center; justify-content: center;
            font-family: 'Be Vietnam Pro', sans-serif;
        }
        #la-modal-content {
            background: linear-gradient(135deg, #ff9d2f, #ff6b2b);
            color: #333;
            padding: 20px; border-radius: 15px;
            width: 90%; max-width: 550px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.4);
        }
        .la-header {
            display: flex; flex-direction: column; align-items: center;
            margin-bottom: 20px; color: white;
        }
        .la-header svg { width: 40px; height: 40px; }
        .la-header h2 { margin: 10px 0 0 0; font-size: 24px; }
        .la-header p { margin: 5px 0 0 0; font-size: 14px; opacity: 0.9; }

        .la-card {
            background-color: #fff;
            padding: 20px; border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            margin-bottom: 15px;
        }
        .la-card h3 { margin-top: 0; font-size: 16px; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-bottom: 15px;}

        .la-button {
            padding: 10px 15px; font-size: 14px;
            border: none; border-radius: 8px; cursor: pointer;
            font-weight: 500; transition: all 0.2s ease;
            flex-shrink: 0;
        }
        .la-button:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.2); }
        .la-button-primary { background-color: #28a745; color: white; width: 100%; padding: 12px; font-size: 16px; }
        .la-button-secondary { background-color: #007bff; color: white; }
        .la-button-danger { background-color: #dc3545; color: white; width: 100%; }
        
        #card-list-container { display: none; }
        #card-list-table { width: 100%; border-collapse: collapse; }
        #card-list-table th, #card-list-table td { padding: 10px; text-align: left; border-bottom: 1px solid #eee; }
        #card-list-table th { color: #888; font-size: 14px; }
        
        .delete-rows-container { display: flex; flex-direction: column; gap: 15px; }
        .delete-row { display: flex; gap: 10px; align-items: center; }
        .la-input {
            flex-grow: 1; padding: 10px;
            border: 1px solid #ccc; border-radius: 8px;
            background-color: #f9f9f9;
        }
        #log-output {
            background-color: #1e1e1e; color: #00ff00;
            padding: 15px; border-radius: 8px;
            height: 120px; overflow-y: auto;
            font-family: 'Courier New', monospace; font-size: 13px;
            white-space: pre-wrap; border: 1px solid #444;
        }
        .la-footer { text-align: center; font-size: 12px; color: white; opacity: 0.8; margin-top: 15px; }
    `;

    const modalHTML = `
        <div id="card-remover-modal">
            <div id="la-modal-content">
                <div class="la-header">
                    <svg viewBox="0 0 24 24" fill="white"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"></path></svg>
                    <h2>Life Agency</h2>
                    <p>Professional Facebook Tools</p>
                </div>

                <div class="la-card">
                    <button id="scan-cards-btn" class="la-button la-button-primary">1. Bắt đầu quét thẻ</button>
                </div>

                <div id="card-list-container" class="la-card">
                    <h3>2. Danh sách thẻ tìm thấy</h3>
                    <table id="card-list-table">
                        <thead><tr><th>Loại Thẻ</th><th>4 Số Cuối</th></tr></thead>
                        <tbody></tbody>
                    </table>
                </div>

                <div id="actions-container" class="la-card" style="display: none;">
                    <h3>3. Hành động Xoá Thẻ Chỉ Định</h3>
                    <div class="delete-rows-container">
                        <div class="delete-row">
                            <input type="text" id="visa-input" class="la-input" placeholder="Nhập 4 số cuối thẻ Visa, VD: 1234, 5678">
                            <button id="delete-visa-btn" class="la-button la-button-secondary">Xoá Visa</button>
                        </div>
                        <div class="delete-row">
                            <input type="text" id="mastercard-input" class="la-input" placeholder="Nhập 4 số cuối thẻ MasterCard, VD: 1111, 2222">
                            <button id="delete-mastercard-btn" class="la-button la-button-secondary">Xoá MasterCard</button>
                        </div>
                        <div class="delete-row">
                            <input type="text" id="other-input" class="la-input" placeholder="Nhập thẻ khác, VD: Amex 1004, JCB 2005">
                            <button id="delete-other-btn" class="la-button la-button-secondary">Xoá Thẻ Khác</button>
                        </div>
                    </div>
                    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                    <button id="delete-all-btn" class="la-button la-button-danger">Xoá TẤT CẢ Thẻ</button>
                </div>

                <div class="la-card">
                    <div id="log-output">Chào mừng bạn đến với tool xoá thẻ...</div>
                </div>

                <div class="la-footer">
                    Được phát triển bởi Mr.Rain - Life Agency | Telegram: @MrRain9x
                </div>
            </div>
        </div>
    `;

    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // --- PHẦN 2: LOGIC XỬ LÝ SỰ KIỆN VÀ TÍCH HỢP CODE ---

    const modal = document.getElementById('card-remover-modal');
    const scanBtn = document.getElementById('scan-cards-btn');
    const cardListContainer = document.getElementById('card-list-container');
    const actionsContainer = document.getElementById('actions-container');
    const cardTableBody = document.querySelector('#card-list-table tbody');
    const logOutput = document.getElementById('log-output');
    
    // Elements mới theo yêu cầu
    const visaInput = document.getElementById('visa-input');
    const deleteVisaBtn = document.getElementById('delete-visa-btn');
    const mastercardInput = document.getElementById('mastercard-input');
    const deleteMastercardBtn = document.getElementById('delete-mastercard-btn');
    const otherInput = document.getElementById('other-input');
    const deleteOtherBtn = document.getElementById('delete-other-btn');
    const deleteAllBtn = document.getElementById('delete-all-btn');

    let paymentCards = [];

    function log(message, isError = false) {
        const timestamp = new Date().toLocaleTimeString();
        logOutput.innerHTML += `\n[${timestamp}] ${message}`;
        if (isError) console.error(message); else console.log(message);
        logOutput.scrollTop = logOutput.scrollHeight;
    }

    modal.onclick = (event) => {
        if (event.target == modal) modal.remove();
    };
    
    scanBtn.onclick = async () => {
        log("Bắt đầu quá trình quét...");
        scanBtn.disabled = true;
        scanBtn.innerText = "Đang quét...";
        try {
            await getAndDisplayCards();
        } catch(e){
            log(`Lỗi nghiêm trọng khi quét: ${e.message}`, true);
        } finally {
            scanBtn.disabled = false;
            scanBtn.innerText = "1. Bắt đầu quét lại";
        }
    };

    // Hàm xử lý logic xóa cho Visa và MasterCard
    const processDeletion = async (cardType, inputElement) => {
        const rawInput = inputElement.value;
        if (!rawInput) {
            log(`Vui lòng nhập 4 số cuối của thẻ ${cardType} cần xoá.`, true);
            return;
        }
        
        const targetNumbers = rawInput.split(',').map(num => num.trim()).filter(Boolean);
        if (targetNumbers.length === 0) {
            log(`Định dạng nhập không hợp lệ cho thẻ ${cardType}.`, true);
            return;
        }

        log(`Bắt đầu quá trình xoá ${targetNumbers.length} thẻ ${cardType}...`);
        const cardsToDelete = [];
        targetNumbers.forEach(num => {
            const card = paymentCards.find(c => c.card_association_name.toLowerCase().includes(cardType.toLowerCase()) && c.last_four_digits === num);
            if (card) {
                cardsToDelete.push(card);
            } else {
                log(`[CẢNH BÁO] Không tìm thấy thẻ ${cardType} có số cuối ${num}.`, true);
            }
        });

        if (cardsToDelete.length === 0) {
            log("Không có thẻ hợp lệ nào được tìm thấy để xoá.");
            return;
        }

        const deletionPromises = cardsToDelete.map(card => 
            deletePaymentCard(card.credential_id, card.card_association_name, card.last_four_digits)
        );
        
        await Promise.all(deletionPromises);
        log(`Hoàn tất chu trình xoá thẻ ${cardType}.`);
        setTimeout(getAndDisplayCards, 2000);
    };

    // Sự kiện cho nút xoá Visa và MasterCard
    deleteVisaBtn.onclick = () => processDeletion('visa', visaInput);
    deleteMastercardBtn.onclick = () => processDeletion('mastercard', mastercardInput);
    
    // Sự kiện cho nút xoá thẻ khác
    deleteOtherBtn.onclick = async () => {
        const rawInput = otherInput.value;
        if (!rawInput) {
            log("Vui lòng nhập thông tin thẻ khác cần xoá.", true);
            return;
        }

        const targets = rawInput.split(',').map(t => t.trim()).filter(Boolean);
        if (targets.length === 0) {
            log("Định dạng nhập không hợp lệ cho thẻ khác.", true);
            return;
        }

        log(`Bắt đầu quá trình xoá ${targets.length} thẻ khác...`);
        const cardsToDelete = [];
        targets.forEach(target => {
            const parts = target.split(' ').map(p => p.trim()).filter(Boolean);
            if (parts.length < 2) {
                log(`[CẢNH BÁO] Định dạng "${target}" không hợp lệ. Bỏ qua.`, true);
                return;
            }
            const name = parts[0];
            const number = parts[parts.length - 1];
            const card = paymentCards.find(c => c.card_association_name.toLowerCase().includes(name.toLowerCase()) && c.last_four_digits === number);
            if (card) {
                cardsToDelete.push(card);
            } else {
                log(`[CẢNH BÁO] Không tìm thấy thẻ khớp với "${target}".`, true);
            }
        });

        if (cardsToDelete.length === 0) {
            log("Không có thẻ hợp lệ nào được tìm thấy để xoá.");
            return;
        }

        const deletionPromises = cardsToDelete.map(card => 
            deletePaymentCard(card.credential_id, card.card_association_name, card.last_four_digits)
        );
        
        await Promise.all(deletionPromises);
        log("Hoàn tất chu trình xoá thẻ khác.");
        setTimeout(getAndDisplayCards, 2000);
    };
    
    deleteAllBtn.onclick = async () => {
        if (paymentCards.length === 0) {
            log("Không có thẻ nào để xoá.", true);
            return;
        }
        if (confirm(`BẠN CÓ CHẮC CHẮN MUỐN XOÁ TẤT CẢ ${paymentCards.length} THẺ KHÔNG?`)) {
            log("Xác nhận xoá tất cả. Bắt đầu quá trình...");
            const deletionPromises = paymentCards.map(card => 
                deletePaymentCard(card.credential_id, card.card_association_name, card.last_four_digits)
            );
            await Promise.all(deletionPromises);
            log("Hoàn tất chu trình xoá tất cả thẻ.");
            setTimeout(getAndDisplayCards, 2000);
        } else {
            log("Đã huỷ hành động xoá tất cả.");
        }
    };

    // --- PHẦN 3: CODE LOGIC GỐC (ĐÃ ỔN ĐỊNH) ---
    let fb_dtsg_token, uid, ads_id, bm_id;

    function getRequiredVariables() {
        try {
            fb_dtsg_token = require("DTSGInitialData").token || document.querySelector('[name="fb_dtsg"]').value;
            uid = require("CurrentUserInitialData").USER_ID || document.cookie.match(/c_user=(\d+)/)[1];
            ads_id = new URLSearchParams(location.search).get("asset_id");
            bm_id = require("CurrentBusinessUser").business_id;
            if (!fb_dtsg_token || !uid || !ads_id || !bm_id) {
                 log("Thiếu thông tin xác thực. Vui lòng đảm bảo bạn đang ở đúng trang quản lý PTTT và thử lại.", true);
                 return false;
            }
            log("Lấy thông tin xác thực thành công.");
            return true;
        } catch (e) {
            log("Lỗi nghiêm trọng khi lấy biến xác thực. Bạn có ở đúng trang không?", true);
            console.error(e);
            return false;
        }
    }
    
    async function getAndDisplayCards() {
        if (!getRequiredVariables()) return;
        log("Đang gửi yêu cầu lấy danh sách thẻ...");
        const url = 'https://business.facebook.com/api/graphql/';
        const bodyData = new URLSearchParams({
            'av': uid, '__user': uid, '__a': 1, 'fb_dtsg': fb_dtsg_token, 'jazoest': '25493',
            'fb_api_caller_class': 'RelayModern',
            'fb_api_req_friendly_name': 'BillingHubPaymentSettingsPaymentMethodsListQuery',
            'variables': JSON.stringify({ paymentAccountID: ads_id }),
            'server_timestamps': true, 'doc_id': '29115481111399673'
        });
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: bodyData.toString()
            });
            if (!response.ok) throw new Error(`Phản hồi mạng không ổn định: ${response.statusText}`);
            const resultData = await response.json();
            if (resultData.errors) {
                 const errorDescription = resultData.errors.map(err => err.description || err.message).join(", ");
                 throw new Error(`Facebook API Error: ${errorDescription}`);
            }
            if (!resultData.data || !resultData.data.billable_account_by_payment_account) {
                throw new Error("Dữ liệu trả về không đúng cấu trúc mong đợi.");
            }
            const methods = resultData.data.billable_account_by_payment_account.billing_payment_account.billing_payment_methods || [];
            paymentCards = methods
                .filter(method => method.credential && method.credential.credential_type === "CREDIT_CARD")
                .map(method => ({
                    credential_id: method.credential.credential_id,
                    card_association_name: method.credential.card_association_name,
                    last_four_digits: method.credential.last_four_digits
                }));
            log(`Quét thành công! Tìm thấy ${paymentCards.length} thẻ.`);
            cardTableBody.innerHTML = '';
            if (paymentCards.length > 0) {
                paymentCards.forEach(card => {
                    const row = `<tr><td>${card.card_association_name}</td><td>•••• ${card.last_four_digits}</td></tr>`;
                    cardTableBody.innerHTML += row;
                });
                cardListContainer.style.display = 'block';
                actionsContainer.style.display = 'block';
            } else {
                cardListContainer.style.display = 'none';
                actionsContainer.style.display = 'none';
                log("Tài khoản này không có thẻ nào.");
            }
        } catch (error) {
            log(`Lỗi khi lấy danh sách thẻ: ${error.message}`, true);
        }
    }

    async function deletePaymentCard(credentialId, cardAssociationName, lastFourDigits) {
        log(`Đang xoá thẻ: ${cardAssociationName} ···· ${lastFourDigits}...`);
        const deletionUrl = "https://business.facebook.com/api/graphql/";
        const deletionBody = new URLSearchParams({
            'av': uid, '__user': uid, '__a': 1, 'fb_dtsg': fb_dtsg_token, 'jazoest': '22112',
            'fb_api_caller_class': 'RelayModern',
            'fb_api_req_friendly_name': 'useBillingRemovePMMutation',
            'variables': JSON.stringify({
                "input": { "payment_account_id": ads_id, "payment_method_id": credentialId, "actor_id": uid, "client_mutation_id": Math.floor(Math.random() * 10).toString() }
            }),
            'server_timestamps': true, 'doc_id': '6325673510865212'
        });
        try {
            const res = await fetch(deletionUrl, {
                method: "POST",
                headers: {"Content-Type": "application/x-www-form-urlencoded"},
                body: deletionBody.toString(),
            });
            if (!res.ok) throw new Error(`Yêu cầu xoá thất bại.`);
            const result = await res.json();
            if (result.errors) {
                const errorDescription = result.errors.map(err => err.description || err.message).join(", ");
                throw new Error(errorDescription);
            }
            if (result.data?.billable_account_remove_payment_method) {
                log(`[THÀNH CÔNG] Đã xoá thẻ ${cardAssociationName} ···· ${lastFourDigits}.`, false);
            } else {
                throw new Error("Phản hồi không xác nhận đã xoá thành công.");
            }
        } catch (error) {
            log(`[THẤT BẠI] Lỗi khi xoá thẻ ${cardAssociationName} ···· ${lastFourDigits}: ${error.message}`, true);
        }
    }
})();


