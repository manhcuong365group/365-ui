{{-- Câu hỏi thường gặp. Mỗi câu: hoi, dap. --}}
@props(['cau' => []])
<div class="t365__hoi">
    @foreach ($cau as $c)
        <details @if ($loop->first) open @endif>
            <summary><h3>{{ $c['hoi'] }}</h3><x-x365.icon ten="chevron-down" /></summary>
            <p>{{ $c['dap'] }}</p>
        </details>
    @endforeach
</div>
