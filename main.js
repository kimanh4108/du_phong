$(document).ready(function () {

    // =========================================================
    // 1. HIỆU ỨNG NAVBAR KHI CUỘN TRANG (index.html)
    // =========================================================
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 60) {
            $('#mainNavbar').addClass('scrolled');
        } else {
            $('#mainNavbar').removeClass('scrolled');
        }
    });

    // =========================================================
    // 2. TRA CỨU THỜI TIẾT & MÙA SĂN MÂY (index.html)
    // =========================================================
    const weatherData = {
        taxua: {
            season: "Mùa săn mây đẹp: Tháng 10 – Tháng 4",
            title: "Tà Xùa – Thiên Đường Mây Tây Bắc",
            desc: "Độ cao 2.865m, biển mây dày đặc vào sáng sớm khi nhiệt độ giảm sâu ban đêm và nắng nhẹ lúc bình minh.",
            cloudRate: "88%",
            temp: "11°C - 19°C",
            goldenHour: "05:30"
        },
        lacduong: {
            season: "Mùa khô lý tưởng: Tháng 11 – Tháng 5",
            title: "Lạc Dương – Thung Lũng Rừng Thông",
            desc: "Sương mù giăng kín lối mòn xuyên rừng thông từ đêm khuya đến 7h sáng, không khí se lạnh đặc trưng cao nguyên.",
            cloudRate: "76%",
            temp: "14°C - 22°C",
            goldenHour: "05:45"
        },
        baoloc: {
            season: "Quanh năm mát mẻ • Đẹp nhất Tháng 12 – Tháng 4",
            title: "Bảo Lộc – Đồi Chè & Suối Mơ",
            desc: "Sương sớm bảng lảng trên những triền đồi chè xanh mướt, thích hợp nghỉ dưỡng tĩnh lặng và thưởng trà.",
            cloudRate: "72%",
            temp: "17°C - 25°C",
            goldenHour: "05:50"
        },
        trian: {
            season: "Mùa nước nổi & Hoàng hôn: Tháng 11 – Tháng 5",
            title: "Hồ Trị An – Bình Yên Mặt Nước",
            desc: "Gió hồ mát rượi, bầu trời quang đãng ít mây mù, cực kỳ lý tưởng để ngắm sao đêm và chèo SUP sáng sớm.",
            cloudRate: "45%",
            temp: "23°C - 31°C",
            goldenHour: "06:00"
        }
    };

    $('.weather-tab').on('click', function () {
        $('.weather-tab').removeClass('active');
        $(this).addClass('active');

        const placeKey = $(this).data('place');
        const info = weatherData[placeKey];

        if (info) {
            $('#weatherDisplay').fadeOut(150, function () {
                $('#wSeason').text(info.season);
                $('#wTitle').text(info.title);
                $('#wDesc').text(info.desc);
                $('#wCloudRate').text(info.cloudRate);
                $('#wTemp').text(info.temp);
                $('#wGoldenHour').text(info.goldenHour);
                $(this).fadeIn(200);
            });
        }
    });

    // Xử lý thanh tìm kiếm nhanh ở trang chủ -> Chuyển sang products.html kèm bộ lọc
    $('#quickSearchForm').on('submit', function (e) {
        e.preventDefault();
        const type = $('#searchType').val();
        localStorage.setItem('selectedFilter', type);
        window.location.href = 'products.html';
    });

    // =========================================================
    // 3. DỮ LIỆU & BỘ LỌC KHU GLAMPING (products.html)
    // =========================================================
    const campsites = [
        {
            id: 1,
            name: "Tà Xùa Cloud Camp",
            location: "Bắc Yên, Sơn La",
            category: "san-may",
            badge: "Săn mây",
            price: 1250000,
            img: "ta_xua.jpg", // Ảnh khu Tà Xùa
            shortDesc: "Lều Mông Cổ view trực diện sống lưng khủng long, săn biển mây ngay trước cửa lều.",
            schedule: [
                "14:00: Nhận lều, thưởng thức trà táo mèo nóng ngắm hoàng hôn.",
                "18:30: Tiệc nướng BBQ đặc sản Tây Bắc bên bếp lửa hồng.",
                "05:15: Thức dậy săn biển mây và đón bình minh trên đỉnh gió."
            ]
        },
        {
            id: 2,
            name: "Lạc Dương Pine Valley",
            location: "Lạc Dương, Lâm Đồng",
            category: "rung-thong",
            badge: "Rừng thông",
            price: 1450000,
            img: "lac_duong.jpg", // Ảnh khu Lạc Dương
            shortDesc: "Ẩn mình giữa rừng thông nguyên sinh cách Đà Lạt 15km, không gian tĩnh lặng tuyệt đối.",
            schedule: [
                "14:30: Check-in lều gỗ chữ A, dạo bộ xuyên rừng thông.",
                "19:00: Tiệc tối BBQ & đêm nhạc Acoustic dưới ánh đèn vàng.",
                "06:30: Thiền chuông xoay buổi sáng và dùng bữa sáng bên suối."
            ]
        },
        {
            id: 3,
            name: "Bảo Lộc Misty Hill",
            location: "Bảo Lộc, Lâm Đồng",
            category: "rung-thong",
            badge: "Đồi chè & Suối",
            price: 1100000,
            img: "bao_loc.jpg", // Ảnh khu Bảo Lộc
            shortDesc: "Thức dậy bên tiếng suối chảy róc rách và thưởng thức trà Oolong ấm giữa đồi sương.",
            schedule: [
                "14:00: Nhận lều, trải nghiệm hái chè và pha trà thủ công.",
                "18:30: Lẩu gà lá é & thịt nướng bản địa.",
                "06:00: Đón sương sớm trên đồi chè và check-out lúc 11:00."
            ]
        },
        {
            id: 4,
            name: "Trị An Lakeside Retreat",
            location: "Vĩnh Cửu, Đồng Nai",
            category: "ven-ho",
            badge: "Ven hồ",
            price: 950000,
            img: "ho_tri_an.jpg", // Ảnh khu Hồ Trị An
            shortDesc: "Chỉ cách TP.HCM 2 giờ di chuyển, lý tưởng cho chèo SUP ngắm hoàng hôn cuối tuần.",
            schedule: [
                "15:00: Nhận lều ven hồ, tự do đạp xe xuyên rừng Mã Đà.",
                "18:30: Tiệc nướng hải sản & đốt lửa trại ngắm sao.",
                "05:45: Chèo SUP đón bình minh trên mặt hồ phẳng lặng."
            ]
        }
    ];

    function formatCurrency(num) {
        return num.toLocaleString('vi-VN') + 'đ';
    }

    function renderCampsites(filterCategory = 'all') {
        const $container = $('#campsiteList');
        if (!$container.length) return; // Chỉ chạy khi đang ở trang products.html

        const filtered = filterCategory === 'all'
            ? campsites
            : campsites.filter(item => item.category === filterCategory);

        $('#campCount').text(filtered.length);
        $container.empty();

        filtered.forEach(camp => {
            const cardHtml = `
                <div class="col-md-6 col-lg-3">
                    <div class="card camp-card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                        <div class="position-relative">
                            <img src="${camp.img}" class="card-img-top" alt="${camp.name}">
                            <span class="badge bg-forest position-absolute top-0 start-0 m-3">${camp.badge}</span>
                        </div>
                        <div class="card-body d-flex flex-column">
                            <div class="small text-muted mb-1"><i class="bi bi-geo-alt text-accent"></i> ${camp.location}</div>
                            <h5 class="card-title">${camp.name}</h5>
                            <p class="card-text text-secondary small flex-grow-1">${camp.shortDesc}</p>
                            <div class="d-flex justify-content-between align-items-center pt-3 border-top">
                                <div>
                                    <span class="small text-muted d-block">Từ</span>
                                    <strong class="text-accent fs-5">${formatCurrency(camp.price)}</strong>
                                </div>
                                <button class="btn btn-sm btn-forest rounded-pill px-3 btn-view-detail" data-id="${camp.id}">
                                    Lịch trình
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            $container.append(cardHtml);
        });
    }

    // Kiểm tra xem có bộ lọc truyền từ trang chủ sang không
    if ($('#campsiteList').length) {
        const savedFilter = localStorage.getItem('selectedFilter') || 'all';
        localStorage.removeItem('selectedFilter');

        $('.filter-btn').removeClass('active btn-forest').addClass('btn-outline-forest');
        $(`.filter-btn[data-filter="${savedFilter}"]`).removeClass('btn-outline-forest').addClass('active btn-forest');
        renderCampsites(savedFilter);
    }

    // Sự kiện bấm nút lọc
    $('.filter-btn').on('click', function () {
        $('.filter-btn').removeClass('active btn-forest').addClass('btn-outline-forest');
        $(this).removeClass('btn-outline-forest').addClass('active btn-forest');
        renderCampsites($(this).data('filter'));
    });

    // Mở Modal xem chi tiết lịch trình
    let currentModalCampName = "";

    $(document).on('click', '.btn-view-detail', function () {
        const id = $(this).data('id');
        const camp = campsites.find(c => c.id === id);
        if (!camp) return;

        currentModalCampName = camp.name;

        $('#modalCampTitle').text(camp.name + ' (' + camp.location + ')');
        $('#modalCampImg').attr('src', camp.img);
        $('#modalCampDesc').text(camp.shortDesc);

        const $scheduleList = $('#modalCampSchedule').empty();
        camp.schedule.forEach(step => $scheduleList.append(`<li class="mb-1">${step}</li>`));

        bootstrap.Modal.getOrCreateInstance(document.getElementById('campDetailModal')).show();
    });

    // Chọn địa điểm từ Modal -> Đóng modal, cập nhật form & cuộn xuống
    $('#btnSelectCampFromModal').on('click', function () {
        const modalEl = document.getElementById('campDetailModal');
        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

        if (currentModalCampName) {
            $('#pkgLocation').val(currentModalCampName).trigger('change');
        }

        // Đợi modal đóng xong để tránh Bootstrap trả focus làm cuộn ngược lên
        $(modalEl).one('hidden.bs.modal', function () {
            $('html, body').animate({
                scrollTop: $('#custom-package').offset().top - 80
            }, 400);
        });

        modal.hide();
    });

    // =========================================================
    // 4. CÔNG CỤ TỰ THIẾT KẾ GÓI LỀU (CUSTOM GLAMPING PACKAGE)
    // =========================================================
    function calculateCustomPackage() {
        if (!$('#custom-package').length) return;

        const location = $('#pkgLocation').val();
        const nights = Math.max(1, parseInt($('#pkgNights').val()) || 1);
        const guests = Math.max(1, parseInt($('#pkgGuests').val()) || 1);

        // Lấy thông tin loại lều đang chọn
        const $selectedTent = $('.tent-option:checked');
        const tentPricePerNight = parseInt($selectedTent.val()) || 0;
        const tentName = $selectedTent.data('name');
        const tentImg = $selectedTent.data('img');
        const tentDesc = $selectedTent.data('desc');

        const totalTentCost = tentPricePerNight * nights;

        // Tính tổng tiền các dịch vụ đi kèm
        let totalAddonCost = 0;
        let selectedAddons = [];

        $('.addon-option:checked').each(function () {
            const price = parseInt($(this).val()) || 0;
            const isPerGuest = $(this).data('per-guest');
            const label = $(this).data('label');

            totalAddonCost += isPerGuest ? (price * guests) : price;
            selectedAddons.push(label);
        });

        const grandTotal = totalTentCost + totalAddonCost;

        // Cập nhật giao diện thẻ xem trước bên phải
        $('#previewLocation').text(location);
        $('#previewTentName').text(tentName);
        $('#previewTentDesc').text(tentDesc);
        $('#previewTentImg').attr('src', tentImg);
        $('#previewMeta').text(`${nights} đêm • ${guests} khách`);
        $('#previewTentPrice').text(formatCurrency(totalTentCost));
        $('#previewAddonPrice').text(formatCurrency(totalAddonCost));
        $('#previewTotalPrice').text(formatCurrency(grandTotal));

        return {
            location, nights, guests, tentName, selectedAddons,
            totalFormatted: formatCurrency(grandTotal)
        };
    }

    // Lắng nghe mọi thay đổi trong form thiết kế gói lều
    $('#pkgLocation, #pkgNights, #pkgGuests, .tent-option, .addon-option').on('change input', calculateCustomPackage);

    // Chạy tính toán lần đầu khi tải trang
    calculateCustomPackage();

    // Lưu gói đã thiết kế vào localStorage và chuyển sang trang liên hệ đặt chỗ
    $('#savePackageBtn').on('click', function () {
        const pkgData = calculateCustomPackage();
        localStorage.setItem('customGlampingOrder', JSON.stringify(pkgData));
        window.location.href = 'contact.html';
    });

});