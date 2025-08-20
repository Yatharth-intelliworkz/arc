<footer>
    <div class="container">
        <div class="ft_wrapper">
            <div class="ft_left">
                <div class="ft_top">
                    <img src="./images/ft_logo.svg" alt="" class="img-fluid">
                    <div class="ft_top_left">
                        <p>From architectural models to industrial-grade prototyping — we bring your visions to life
                            with precision, speed, and style.</p>
                        <div class="ft_social">
                            <a href=""><img src="./images/linkedin.svg" alt="" class="img-fluid"></a>
                            <a href=""><img src="./images/x.svg" alt="" class="img-fluid"></a>
                            <a href=""><img src="./images/fb.svg" alt="" class="img-fluid"></a>
                            <a href=""><img src="./images/insta.svg" alt="" class="img-fluid"></a>
                            <a href=""><img src="./images/wa.svg" alt="" class="img-fluid"></a>
                        </div>
                    </div>
                </div>
                <div class=" ym_cpy">
                    <p class="mb-0">© 2025, ARC 3D. All Rights Reserved.</p>
                    <div class="d-flex gap-2">
                        <a href="">Terms & Conditions</a>
                        <a href="">Privacy Policy</a>
                    </div>
                </div>
            </div>
            <div class=" ft_right">
                <div class="ft_menu">
                    <h4 class="ft_head">Quick Links</h4>
                    <ul class="ft_list">
                        <li><a href="">Home</a></li>
                        <li><a href="">About</a></li>
                        <li><a href="">Architectural Models</a></li>
                        <li><a href="">Industries</a></li>
                        <li><a href="">Projects</a></li>
                        <li><a href="">Blogs</a></li>
                        <li><a href="">Contact</a></li>
                    </ul>
                </div>
                <div class="ft_menu">
                    <h4 class="ft_head">Services</h4>
                    <ul class="ft_list">
                        <li><a href="">3D Printing</a></li>
                        <li><a href="">Large Scale Model Making</a></li>
                        <li><a href="">Architectural Model Making</a></li>
                        <li><a href="">3D Scanning</a></li>
                        <li><a href="">Prototyping</a></li>
                        <li><a href="">Interactive Technology</a></li>
                    </ul>
                </div>
                <div class="ft_menu">
                    <h4 class="ft_head">Technologies</h4>
                    <ul class="ft_list mb-5">
                        <li>
                            <a href="">SLA (Stereolithography)</a>
                        </li>
                        <li>
                            <a href="">FDM (Fused Deposition Modeling)</a>
                        </li>
                        <li>
                            <a href="">SLS (Selective Laser Sintering)</a>
                        </li>
                        </li>
                    </ul>
                    <h4 class="ft_head">About</h4>
                    <ul class="ft_list">
                        <li>
                            <a href="">Our Story</a>
                        </li>
                        <li>
                            <a href="">Team</a>
                        </li>
                        <li>
                            <a href="">Our Process</a>
                        </li>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="ft_bottom">
            <img src="./images/ft_bottom.svg" alt="" class="img-fluid">
        </div>
    </div>
</footer>
<script src=" https://code.jquery.com/jquery-3.7.1.min.js"
    integrity="sha256-/JqT3SQfawRcv/BIHPThkBvs0OEvtFFmqPF/lYI/Cxo=" crossorigin="anonymous"></script>
<!-- bootstrap links -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-ndDqU0Gzau9qJ1lfW4pNLlhNTkCfHzAVBReH9diLvGRem5+R9g2FzA8ZGN954O5Q" crossorigin="anonymous">
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.9.0/slick.js"
    integrity="sha512-eP8DK17a+MOcKHXC5Yrqzd8WI5WKh6F1TIk5QZ/8Lbv+8ssblcz7oGC8ZmQ/ZSAPa7ZmsCU4e/hcovqR8jfJqA=="
    crossorigin="anonymous" referrerpolicy="no-referrer"></script>
<script src="./js/script.js"></script>
<!-- <script src="./js/app.js"></script> -->

<!-- aos -->
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script src="https://unpkg.com/lenis@1.3.8/dist/lenis.min.js"></script>
<script>
// Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
</script>
<script>
AOS.init();
</script>
</body>

</html>