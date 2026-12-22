{{-- Hỏi đáp. Mỗi câu: hoi, dap. Dữ liệu FAQ cho Google phải khớp chữ đang hiện. --}}
@props(['tieuDe' => 'Câu hỏi thường gặp', 'cau' => [], 'zalo'])
<div {{ $attributes->merge(['class' => 't365-hoi-dap']) }}>
    <section>
        <div class="t365__dau">
            <h2>{{ $tieuDe }}</h2>
            <p>Chưa thấy câu của bạn? Nhắn cửa hàng, có người trả lời.</p>
            <a class="t365__nut" href="{{ $zalo }}" target="_blank" rel="noopener noreferrer"><x-x365.icon ten="message-circle" />Nhắn Zalo</a>
        </div>
        <div class="t365__cau">
            @foreach ($cau as $c)
                <details @if ($loop->first) open @endif>
                    <summary><h3>{{ $c['hoi'] }}</h3><x-x365.icon ten="chevron-down" /></summary>
                    <p>{{ $c['dap'] }}</p>
                </details>
            @endforeach
        </div>
    </section>
</div>
