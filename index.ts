// Crypto Swing Bot v8 — Self-Learning Edition — Zero-Dependency Cloudflare Worker
// No heavy npm packages (ccxt removed): native Kraken REST + Web Crypto API + DexScreener + RugCheck + Workers AI

const ICON_PNG_B64 = "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAA1w0lEQVR42u19a5Bk5Xne83zndM9ld1kWWHZZkJC4CgmBEAIkQEJSnFi2XHY5Ljt2ErtSpSSV5I9TFnJSqXJ+OhVLju0qx38SO5VLVRw7ViTZsS1Zsa6AkJARiJvEXbCC3WW5LMvuzHSf78mP73K+71x6ZnZnZ3qgu7p2e7p7Zs70ec77Pu/teYHZbXab3Wa32W12m91mtzfejW/w3/96uOmNcwI5g9KmAEevMwCx9TVnZukMGBu13qFtDSD2g6bj8Qw1p4Qm9cClASZtLwCxCzeM/zJ7zww5G2KTFP5T+3mdORjxjEPH/5t/6Z6Zua0NdGfKUaLwjM4sjHgGfliCFYYv2YIUgE9cu3Wk4UzYdG4ZpfvkfU30OFOUPUhgpGkDUCd0GFxVND+bgJhJ8NDGY4nreWHTrKzDkzNCCvbpzMCIG4yezOqEZzYNN+uCjjbBAG0pjBySlCIpwGjjMMSN+QENYxMfTIbOp+6vSd/sduqfP3H7NWuAkXIw5SRpCwDUNjxMDM/t13b/7E/d36R7nQmM2W0tJ6AdybIHTAI+lcJow0wRNwg9yYNPdEEn4qbB8s58ouJ1bXtyO9QIe9tIkrNGuSk6PQxx49BDmJbhaeImPFYeec5upwsmJmFv8mUbSc4U2ZYpOlUM8RS/IyU9pofxpLEAkEWVncc6g9PpnDfmpqiRfmufGnde7OlSIm4MehpuqxFGduJmxnvOKB9iy0U0YBTd2elhqDh19Jh+9LShox7QaCqv5g1IHGzd8Yv5hZog685DuGV//V0378edh+qMXcP3bfyH1wB1Gz0x6wDB9kPndQCabQCmVj3AJKcvmqK2HWrHNxtjgdaKnnayARuePj+tz5dnMpV3pn/+KQQ69SffZYpSO5S+gRsLoJSRrY6ejU93btipXQcEJt836tdtIowaFGkVDK31+Llu9Dj204keu8FZzk3xVlz3R6J1uq4p8WuTA2fny6wyQ7CGgzfrOIRGznD60cPJxU7mf9eazUbH+yd+85Zbo2YSLjlZsYzfcXLXdNDFOsyPScxPH3qmxG31nrNwprlxfGWNSNpyGLHFhJj7slv2465DTejwdCxQ23mRuD3PJWxQQvPM+6zc3pwy+ZmAvA4kTROM0pbFxomLt9uvbZ7u1TBUrCnyci7T9ATt9UFoKg1PP3RWtUOTz3fft68FRlv8KbE+vyDuahHqGnM8VQvU2VXYQE+W6dG2gc4EE2KY3Ul/5WRP9puftcNoaz1au7jUJEPISyKnSKKZubDbr20ehF0fY990n9UDnexdCUqYc2oDGtA4A5yXKrP7RGhO5qRbgqGsRzGcRPQ4stWO0qxufnojL7RyzdNkeCZDJ57++DFE0LhXInQCjPzbk3cmXQnsmBHo+O08lazBGcRQfhL7IrKJKOJq7CfkDH41mB/XoWHVbAmYCsPTRfraJqcVjkRT20qZdH/cyp5pXD8T+5zUnxrSllx+SXLY2eDY+/EbocRhNaG+Ua7h4m4kttvtSNOKnrVChzR5jN++5hSYgwiB7ksLMHwI8c1yH1f4uJmDg+E9bchwKz7MOvohBP+H1cdDQOAkfJtJ5yZasE90he7YosiLXbPSnT6r6bByg+wzW6QJLsmABVgABVCCg/qOEijCqxkrily7HXZwkkfrvAi4+ehRz2mFj7i5ygio6T1LDR5e+6/cDk2n4WEOHXTgJoOUIQqyIAqyJAfkkBwkd/dlWb8NJiCvZgwtGLEFo2nDEFpVy0/d30Hd2Htk5SokuvFtjZ7UTTY/63JbjRnqdq8nADLyYhpvYwJrZsqBKMhKFrRQBVYuRUJaSICJjiwx9wpeicw8mho+i1vpy7zbYu2Im+kYejfdc1TlKiep3agqbU3YxfUwHrbG71vQgQFRx1koyAIXfmTPx3/23zbf7/5SKwC/86e//vRnjohgJVnPEDKakMJICemJ5yb9mTUl2lI+FPEhZSbzE9fiN+7LjqR1YGatGZS2/9pKFZoJhqfts3JvxSQZGHODBR2/4cA/Q8eHnDUqPMJgyJKBJ/lvrClRkwy1EnGT3NnW+jL1erHVUlnlpDC+GYmoP3adGvRM8FnpGTWszU9BBtZsBjWnZmItBNDZmwIcUivZK7SQica/w8KszZ1tkR1ScshtLxb9LNcexrP/KpCmy3NNYDx90GFqfjz1QQkOyIGzQGAj9azAE2x4pyRGghAgYt1TyphNCppOdzYNGGqE2GzzGPUdzFryQH28fSvQsybD0+dHWJufELejAAvSBe1DckgWvnGFzC5NCaRYkkMwNK4rWB1ayFPpQIq0milS51nZOjuEiX0K68gDpbfbr80IkLB5lYtTQw/ZUYGpeQ99bt1FWyVRED7ZQw5hBjUBQgmWYFkngWBY42wADIiSNEQBFKBJfkv6q5vxcIsScbXYfjOrG8pp0O2rCGOUqxA3tjLtm0OATgc9meFpDV9H8+MxBJYBFnMwc4YeDUmJQ4CBKhDwOSE5vyZvU8bBb1nIMFSXiTbZUR4Vt9/SGdufaSOU0iDmZ7cTEloLiWZnznsqPVef2yJbdghkwp2djRkQQ5g5mCE5pLclRdOFgVAlDmHmCcgKdOl/54oqggJJK1/xsAlAxLpKkGGoi5xyCrqBtVYvVk46e1uCodNBTyqk15gCIJKShQvFa+pjhuAQnKcZMtYrPNScXbfhBw/IOdLC3YOlAShUlMOQhMqZolBjsuq3Q10UtU2oNzu72Afo5nGUa0/6bgaG1oKeBpnokyZKfVaEjjNCBVmiZj9z5BzMAsyCI9H0LswkURghghU5hJn3JVUI1sVhdAQbrCACFgApwdIVtFW4BwTdyGVue9ZOqDcfPasdTLl28Gz6aCl7qysTSE/Sn1CXI0wM2hnDLpQwA3IOZkizIM7TLNDM0RdNcwDBABUEmCHNImMNwECWoet3LBiiEixhJQsQDjS0AAgjOQz5tC8hNYOyCedr05hQH4jWF8Zv/o2r5XvWgh4TiA6JQrHTJULHBV8s5cOuOZo5mAUWizQLKOZcyT1wIJPE8BAA9+aQC5Q1NAbWgAVkIIchK1T0LVMWsJQRKkAkvVnyrs8kQW2DVk8RIVp7FDYt6EF3tnASegJQoqsqANIhBgVpiBI05EAsgAGNoz5zNPMwCzSLMIsw84Zl7cKce5RAC5EkOGSxI1gRkga2EApqJBTkGBpLFVE5DMGZIlbeeUWzRN+YVmciO/J1m2+EtjGA+qhPW1e6QXcQ3FNsqzOq66OGKANrdkmdAU1JDGCGNHPgPMw8iwUUizCLNPP0YXyRtPQEFwbAzNPs8NBBIVsABVnKLlMlMIIqqALG0FiwUEVWkBEsVYnOu7kjtyIg58gMYPvwMdVGqJxS5zUh5qr72AkAhcsaJ+lBV/UsgJIsiNJXSVmAATocwMyBczRzKBbJeZhFFIs0c+H9pk6yMhaJCDOHYid9AcSQRiyhZXAAjaQVykFnTFXQGKygsWipsVhRzjJVdUI2aW7sisim3giV04iezqZm5lVrB6PC+SzG1A4cSjzRIUtgAN8jNvAFLzMEhywWsfOS4TkX7z5v/7nn7T5v58KunXM7985f4DrqfeyWlm4oEf/k7Z848fZXXxm/+NLS0ReOHz7y8uGjh44efvzoq4+NtAyNpBE1BkawY2+HNKbGYgGNgQoYASGmk9PBIWkkuxUpt9ehC5tAnBv6MiZBTwGWCLgJiCnBoYvVaQbkUDsuGbztlkuvuOhtb9pxyTk436CIPay+ncMQRixC3iieUwsaolJBs7PavcPsPjD3VpXQLuBC6V2oNH6FR587+cwzLz717A+eOXj/4RNPrGgsjaiRNILG9PAywpgY5+31Fr3h2HR7sXLanVdT/T6KSyCihyVRiCVR0rVkoKTzUxyCQ+69YeetH7z56j3v2VXt8d6NvtEHyb/hATuq8fHsVkoHx2AAS1QqbXmO3XfO3L537H+PzhfejeXixLMrTzx66KFHH3zsubuOjl+WXYHcnbC+kT3U5UVSIiZVOaYSTuWUmp8JxNl3oLp+LrAgSrGIzcs+WWyGKHbzxp+/+sOX/cTZ9lwYEMTA17loEug4SNVfhvirUY23jqWQFXwU5kMqwBAWvohhAUtYzGvHpYOrLz1w9Uf2Qx/Wi+bQQ0e+c9+3733680eqV6wh5fi0AN9OFKxPtxGaubD1mp829QkwIhP0FKjb4IcwQ3Ie5S7c9rEbP/ymn5yz8yA48IFYjY/6X0bKXE8Sso7hfSkjJqNtwsCsaOAbpT1uBIUvFZ6pAMtz7f5b9/zoLR/6Ufuh8cHqyfueuue+v3rwha8fl+S7P2y4PGxnTmhKvVg5veanEcwHMhTCdReou3wgzQB0UdUCL/+pA3//5o/t1G4A9CanEz3Jz4mgiQ32KYhdU738IYgBTKQoxrMu0FI2zguDFWQJAw8jEpSpyjfx8ovefPlH/xF+7dAnXvveik9bG0JqtKNtWVZ6GwBoLeYHrepEUg1FkURVczTzLM82P/fxn7xu8f0EXLUrYTaJyYkoaT9g4rzyMhzDbGFtHRyaKQWSJAMKsG5aI2R3qmBUvCmVIiIHYEFZoXK5yrQlSDMXtkHmx91M3Qafo4cOPTuvHP7yP/+VPXavT+QUTMMrj5vUwESikzAe5gpA2UymEnAbwHf/ACBdkO8q9hYgZMBQ9goRO3wFRETh2ZJvW6sIIzm0oa+mMQPQWrAzwfygdjqxIGoGHj17rl/4lV/81wva6aqkvlUjhugpxWmjpAc9vaE0677nunMVpJHky1seLyQppL3qBWB9h1qM+OSy5wjd0x2zYzMArRJtrVYYq0lJ2srjmiu466rh7f/w38zZRZc2NK6YVWaReW148lEb9iEmTNuhS0chiit0p2yQUTeXT5IAQ1pfwfdxnEsf0FMr95eGqcU2DZpGNJVTCmx2mx8/mu4bwcA5DveZX/6nH5/Tou/Q8IlEn1pkHL0wTfPWVFBQLYvQRFLEig0PXOztn8n1OiLalNJ/b+HUMHKugd93DYhcD0CmA07lFCCl4b/6zY+p28Hoyulz/Af/8ud22/Oc/oEZhC7VMri5InFbyW9TwojbaGEnekI2KIGOC9fZEFZv2C01phA4Oe2+DbLPWw2gVfxXR5tzYkgCuRmAQ1z5Mxe9fXiDIzrR9rhSBtLOVKKtUeI6lzOC7CeipLQFWAkObIKhGknqHrZswK6JpHxYrIGbbROETVsU1tHAWg9zgUjiL5od/IX3fYwIXCdFT6yot9DjzYNroohhkf9dblyQZO7agh5SBp34r++f75p3apuumGPM9PzzfxtFjOkGUzkFqFmFCfkZZCSCcyU4wI2/dPVidRYHYTTH6frE0D3pCAMTEcdAXNTYahPJVuSzDJbKmx/KuhafBoAAS+UqkXSUyte5XH3Df4sDU02kbIssTyI9U4emaSPReeEdoV8Mrvbpe3pY0gz4kSt/mog9QPEeShNFi01l5JcKV79l9RyefvTkdw8vPT8/WPipXb9Um0MFMDiyXPE//+A3j/7w5eFgMD+YP3vx7HMWzztnuHf/8KJzsW8wmq8NT2bxIm5q/LnDkKU3S96fKhfMWQ0uUwCnqarGNzgQUi2EqCDmXNWBD+/ZUZ3NQdLCXLdkJNQHOZl1VkSu4IAVLn3p1T/9zvfvr5blfv6eC3ZqMcsiAoHBWMJqvGRPHqpeW67s0tIzyy9r5UmtQCOpwmAn919x9iVvvvSSPVdcVFwyVy1k+4osE0fmax0YQ5WCUcR2vJVTgZjJ9iiGwUHFhwPeesv7aRTiMsQWwbS81SIilARRFSQ8qQf/6G/+cHwcQMj4FdAYsiExE5muDaarosaolmiXYE/KLof2jBE0RnXMPvXs0afs0b/W3ZB2XzH/tndddvWBd73FXFVUZRb5Vx5J1goVVEVmhnq6fgag02LQyIyQlwzzU+tEgSvOeqdbosZUiTcqO3fJirjJLOcvHq7u+ZOvf0ZjytbhHg00BkJNype3ouOrIAu7ArtMe1LVMu0StAyNoBVo7HpVQ1Bm+eK9S3d++7t34n5T4uL3n/+ea2965473DFcWPBNyYBoj+3KbhfBTx4F6uqFrJAmGKLFwUbmr2oOBw0oschFtUXC17hbH8dKn7/yMXaanID7LRxSwFWNySHkK0f87hl1GtUK7DLssLbNuha7iNA8DjEDBCo9/7tDjn/nc/9JnL/6Rvbe+97a3z727qAYelJX3qogEiKEohm3Q11FOBVy6c4l5+3NibA5ct5ehdJVprDLP+uT5QIkSJHzu+T+slqgxrA+LCANRTv/QJ4ckRl2fJAi3FnYFGsGOYEf05mcEjV3Ls1yDom8r8xhykLKq8MRnDj/+J39ULv7xdb9w1Yev/ojzmLWXBLcdFZrinuiuRK3D0P4L9zX6Spsy8u22vmCBKoyffPSgKspSVVCFisKGNvb9JJF5LRINVVRFO3agka08MXIN86qAKvRvVIpNQnHIUJYYY3RSd//Og3ePH1QVhsXQlbNu25vZXNg6CHVbudfTIO4/54LQmpi8mnIm5uwnub3GY3YlBkQhmCdp5E+wEu/pSLdP+lFS8DsuJWhUyam3xoC8Hil0fChkj5LuxJr6+KEwtOVut00+utwuppKJNVqc25nihuhfu9SqMKxgqdbtT0oQSlXZ629pZYVFBSbu0tCylKQaavRZ5gZoLGuzlOYVbV7V1/ovwi0FmZliyDQ2CdcmZ66c7+h27WlybBCqBexgmuAOvfp0PLrPBIbNWblCPxMZJsecApCt7yWTGBReEGGnaOoCOcuAii59eE7pWTLbxQCln+SAg/iZstNW9W/aW9RZ5QJjgyKNGKU2jTp6hjhZgJc1bBIkiRFSrvBFr86grGNDWbsj81x8j6fndKFpuwCotu4CRhpFq6BVgdfsP+Qll13EUrHjjAVYiIXoMNRuMWNuz2oNkCCxkNhINSSLGpl1BZA5ZQXhFDZtzyzQ+hATHUbkCivj5c6VHeq7dOt5IJD48X0/WwzBEqaEGciVZk0JU9aSQqRCUkBMFzZ6o6WoR+60HGIAyPaObaTTbeF4GyvY2KNOwhmANgI+WZgiHF8+lgXYyASsmyld1jvk3JnepT0//t6/Y4YyQ7mhDjPwDUamdB5NefLJmyU/+jNA1nBd+IR4vXaDDlVRq1WxtTLrSAS71OwnrmKdnHSdAajbY9VZHMFK0uGXDufNPfkducaotxzyJRGCBtcN3//Tt/5kuVNmTg5JxZzMUCjj5IZonHadBwSNYGCcyythSpmBc3wyRb4fM5MqZ0bzyeZen45Qczq2Gm6DMF7r+WhiybrC4ecP4eI6BkZor6HQXP8WW/GdHp3P+QAWV/OGS9971ZeO/dn9jz1oR97emBI09UoUKmkbdGS4lBlKY6oCLUwFawVL47o15IdGJNAIkkwObtcZ3eRnicxU9wzh9KYTt0MeKGkqdTHwM98+rBvjFiY3yxcKAibM7DH9/B3blZ9qDedgQTt//Kyf/8j11bN4/OGT33nu+MGyLDuGmhNTx5JmDqokp5BgfQnLqtmL6Eebjc8M+cllElTdXZ/lDBNxILQWa8ws0KmYJTXMj8/wnnxmtFQeX9DOOJceMdS43OvzYXxrBuXGAKGQxilQXIwrLt5xBXY242g/QpockRnKzPueRi83DleQpYzP+yA2qzngulHUIlRLRVjX9yhve7IkkBdYaOpHT66qbp1NMluKlD7ekxAZ14zs4i9XQKigCt87fl/W5mcRSgp5B3vKhGLuJxUEyjvRam2yuAHTJK8a3HrJB6684cKzLx0WO+CF8RZQLKCYVzEvMw8zLyeeZ3yvrbxkkdNKS384A8LYtRsKq2aDZhZogvEJV5uksNlEErxK3Ih33XPntbfewgoofAmzPjeBW9SOzF3PFIzLwLBjWzm7E9C1IgcA4Grc+I4DN2of7LvtyzpycOnpJ1944rHHnjz8wGvVCbCACqiQEwFSARnKDXzViwGFggJgHU+CajvUWoSARAp45sJO3ZfV9SOvNPjkF54/edvxRbsTFVCIFWVi8FznY9RY6B50kBmorCbmeKOby36Oi6Iqc061b89w39X7btRe2PdWh3Xw4Rfvv//B7z53zzF7UraERlAhjUKHGmIjvyio8PiIy6MykbK2+vhUerGiI02ejoTest+/dOehjqv2FGsSyRetcClX0qQXhjJMthSQBQHqqtcuP+vqWhU6DWoaQXF7g3MjRdToBmH2KhJF4cZAdPwuQ7MTu986d/lNF936wfe+/6037l8+7+WXfngMou96o5oHFvPoCgek+O/kxOgZ8GKneuo3HUDokq9D/54UOC3EkEd2+V+SBQ8+/vwtt9080DDlEP4f9nzImVYVsvxykm+MmZoaRshlGIB02N4lHuMal0LFecX+d51344fee9uFN5592D5z4tAyDbOSbZ2QboCp/QlzffmOGYDql8KqFGdjGI7KqWFqrCPnPXXtvpvS72VXEYDd+brMAqX6eWmjSGZ1wpdpPZ+15F7ypcsqwZxfXPi+Sz5w3Qff8dKeg0cfP4aubYC1F6pH1VplMuTZ6g03RNsVQOhZcVqbigAapBUD0oDkC99/+cIPnLu3OBDTvOqrIamFKLZyv3X9SkysBRPcpKYoKOGpqX1Wi515UaxF7bpu303Xf+idB4ePvfL0a8ia3sgk2574svV7Mb7hAITWEj+0djcFADHyoWiNCMMH7nvw+tveNa8dzZJkbJxQxw7JLM7JqRKZ7Vrzdi3nQ2k7dqA4rJUVUy2ihNQvaOd7Lrrlwlv3PPL4I9UJL41Yi+cFISE2R+g3xYttewCtRoOiNWBED0nCjnHPw3df/753zdlFNC5ftDAUT1XQgIrvYeLU2i6Vac9ayq/DigWmeMpNUbZ+lTifB26+6eZHRvcef3Y5ybMzVE5UOy/1f3qcAWhVGpSu/YrymqQri0ZnQ2B8Ut965BtX3XTZTns20on3uucmF9kITTkQGUPl1Ke0dwUl9Jy5qJnrCqp9K5PCakQYUwvH0g5uvPTWQ+c/fuThl+jS6wgynQ5Jto9QY/Je0hmAUh7dpEEhgPGcOpoLgtUJffOuexav05uGl3pimgx6qqHTU9ftQ1FKbOURya4EY0bUg6X01jDOQDLXCjZIswaRL19z/nue3fPIC48c8+bQZq0H9AmhxCOvBTx8IwBoFR7dokEpd/VXf4jIkpZ6WXzvm08+WH3zqsvePu/dmRctSGVW8nsYAatJu5LWaHb1l5JBRyhpOYyzrTUTSnWDg9/NP2jx2gtu+O6Ju088u1IX8myYNKr976aULbYtgFo8ujOdmITRSQdpHmeLEF89uHLHnXe8eOAHl553RVkNG45MiReT6splWjerOXTKd7z0FJWe2kYcl7a2tkSD2Wi+9a7KvOuqd9/5na9VrymOL9ZTrX1lwzMRzL8eAISJa5eTKY1ofpgOoob5B1k+9+CLX/vWV4/sferCvRcuVDtTI5Q4siTzq96jY5L0azYIdOT81BxPq/9t9pG5IxlUczuvKR6+49EwkZj03iuPA7rLdTMLNDmdmPHaOhXDln1SlPOxBGjHeP7hl+684xsPjL452Ke9w/3GSWSkYh3oEgjrYxdKmnM08Q/LhTWZicWwWe8TLhy85dsvfP3k8+NEuEM1E1rVi3EGoDaAgM5sUOIhIoFOylux5dg1c4myOH5w5aF7Hv/yPV95bHg/9qzsHp4zqOaSnp1EExM5btPwXpPvqs9xQo+yQZ10zE01OXOHuvuyxfu/8lCUfQkvsfcD50bj6VRP/XRW49WZSs4avURZxtqCKnhNb/p9yu6OiqzAMewYj//VC09++QscfuHsK+euuOYtb7/g6rfMX7Ew3kWn/x0/oMLbG5nQJ9gp5apmbcSXS+VWgMcCaZ0FVGQ/Voz9BRVg8I75GxYu/vSJR8euIQTt8bS+nNAbXaGsEzB9WVff5BA+ONfzJ9F6DIFhkZuMh5GVrKEFK7CixuAYLz248s1Hv3/P3PfNHBcuMAfedu4lF77l4rMuvaB40057VuhPDtryJrccDRemRMuhtouqG1W9ymzSWF2EkWe3UbUQKpiqePdH33nH737Hda651qXEoa+lJWhr0FROqb1pBiChFyJrtqqHxRiVv0BUSBV7KUmkZQ0jtwzFQhavHdQTL77w1PyRYvFbxQLOv2rXv7j8X9W/2nVYN2ecmzIasceZhAxpnFdryqtJoPE/VgVQgQVQQQY0uOGt77uz/E5UuNYYpGRIG3KdTAzZ1KiYldOFmQmmSIlsKpPGRfm0IWMehRTDwoDIQEPJiQIlWi+KYOrpdIGoluQk7moj1K0SnAAoLaUZ717d5KHHXt1QHTLOTnCtkCq/uVcGB+wlxU7aJbGAKJpELHY21nMaIGv1uSY0KJxaF6UrKXWZqEYICpWpFzRlGlThnyABa0fOFSZTEskUB4Q/OPQfXj3+2jm79ly8661Xzl+zVxe5yVUEbXKasImFaiSy/QEYwEBJ4Uwu8Qiz74azD37hRdeLrXXhZuvs0baRd+mgQWhtYgqLKUGB3v24zSZ0LRrjLFCxtTCeXPO8Rk7jJzgmkzVESxgv69XnVo4dPPSUPfwVe3cxz+ve9o4P7P6xRbvLOakkmJd3W+jawELAZKszSFxy1VsOfvHFjpUaUwaabQGgfmKUoofBFCVBtfMyjFI9Nk66i4YKsQ8LmhEsgVEY0iiDiLPxUpvpNic/lTOGXaZCvF2d1N3feOCeuQd+5Kbb3jv3t/weMU/aUrqWoSebJzSgoYxAXHDuARb3okg2s0zB4M7k2zZS51A3uW5kcpCOAyEfwGCQhEItcOkF6qgx7ZhOZFNRUrMefpUsZWlHsMvuzmqZ1TLtMsbH8fmvfPmLr/4f1PsMqHRFhuq8YgojmqxX/7zFfVm1P6nfTC0TMtsGPJrwvJqUVg2xeMXdFH6OTISFJDn1Z4ensVQ1Gz8CnoKk/BjVCu0K3Q5vu4JqhdUK7ArvuONvfoinEszl4/pp3pS5DnoA1lnlHpoWMV+7EODG5qa3GYC05pfoHUTI9srr8hBUlASDn/zMBlVVewXFUSFBqlPANqKHdatXQI+3W06idYXViHaFWoFGtCuwI3720T+Ow41uGFJdYX/To4UHA84luNkecq1mek1O40FSFojKPTmlUOt6TQZU1diRE22TQ10GGmVGSPnSHaqCHVMVNIZ7bEf+y0OPHhtxOUEe1lT/YSSkg022H28YF5YJhNXj7k7ciabWbfHPMy9WpTsrFJaEKd/RlLmbZNjGJQiiY7RSxYxCuanqAKnn7dPdnmtNJ6PAdruV2xI9zIbM64FU38BVz6cqS8QpWLDwoHaFLWEVl0muZeuT/g0v6iu/79KlDYwcZT5WvZKu6WhEjtIkczvGyiq2agag00UPoiCmX+aNWHo0yTqEkGUJMY4NDYIxOR0bVJUxWTaa7/tLKw2AhCeWqqXwoSY65elURe4lUxM4igBa+8oVrZNQvjETicwNz0f/3QdBfPF3vzZ6SX7PXENWAYCRz+Ik2cI6AWMsTTJrFuRaswWr8fcqOZs9PcixNXJXeVadH0+n0dJCVgq7ID8C4aQ9rkY7fYOxzSzQ+jKIcVCLTCdmdp919g07Pvihf//Rrx35/Bf/01eXj1ZMjFBd4Yht6d6v1VCjyysWoN8AlOwaa+yQR50P9PzdOE3x2nrRgIVA0eiccm+kT22phgbfUl7eP3Ly+Xr/nK2XQasTPZoBaF2OLFqgsGi9sIMPnfcTt/3ajz24cs/n//wvj3z71SQNnP7rxXjlQSaWRCGWZCEOvJCPcftWTS6ckMqcBXk8U/odUa7iAYBGLGBKDHebc3VBbe36Elf59qC4RfX5l38oK1gnBZnnt2byLqcFHYT5mAIsMxJdsLhm/qZrfua9h3/+B19+5Avf/fPvj191mwdChTVI7vgmG0MWQkGUMiU58BgyQ5qBzAD1lGCSJva7fAC3ztcAqCR6J0U6ISm977obDEnTMmCp36rF6nNrZPnEo0+iSjLXa19jqBmAeuhzXYmKZKVAtpbQ76LDPrz5773tH//sO6rvj+/76r1fevprh+xycAeRk7h7Ibjdq04keo5mDmYoMwRL0TQHKhAbFCVTqBjIGv+lb1srxFJnXTj8wM6PxoxUM92MND2tpOgRF/bomTsOO7Esn9XMcg2alJGfWaBJfCieCd90QSYSdDBkUROgAuVVw3dfddP11ftGT4wfvueJu793xxPLLziXEGL4gnC69CXMEJyDcfd5p9IafnKCgNizZkpwDqYSqpinFAucfdH8P7v64wUM030JaeSFujDiVvgo3boiHDbPjl/yGzDDbtdgh4AmjKYGR9skjE9n0YtwfaeChzEK894OpQZXDK+54sprdCVeKY4+fuKhh55+4OkHf3jiuTH87lWxJIfgsAYQh3K/IooiZHq/BEsVc1IFucVywGCXef81t7xv4W8bGJpakLpZyVKy3TLs7FFVLxG/68kvq3JrD11KKaypz9X4+z2XZgBaBUOIW1EYlzjX+5prJaH8cqV4ts67fvED11/1AVyFUbFyFM8dXHrq4LFnjx47+vLLr7z24rIUMDTI9z6bLNFDi2LODM8xw0Gxe+fui3ZffOWOqy/SZX5mPmqZp7mAxt7MsHvVQ6cKwqCy93z2uxrJlUf8hqjeHQ7rKR2+oQHUNQqeUVTW+vBu5UAyQ+MpCoJUr/tkhxhewIsvWLz4PTuIA/57bTEeFysrxRKMCNGw3rqS90N+7MDHcSBPAPr6udiQqEpxnKAHVdjUXG841P0n71p6ttIYGtcLxep6ftj5s+Vpw6kFUGf7mNA5jtcQmUt4dJ0JzMoHgQW3GXo42aUpS5YLWAzeJ/KYZIg/NtEqW9PB9KiY75xP4ikJqoAx6v2YYzkMWemz//PPNJJGAVuOs9mk+osWE5pxoHWASq0LjpkIQqIRxrjchHmxIY+mkRqMprKYSSobddt1WOgcW4uSnosOQc+kduYJ0Biq5Mv4AT2q8LWjf/Hqwytacc/Hnb1+h0wvWjQVVqicLqPT+Rmp693qJtqub7WzD6uhBMRcYTPTg2pTYNYLCmPXB9t7CNiRdPbsx3mucbLieQxUOFYc/fPf/ZKW5SyQNz+hDRI1XrWRk8FvuEx0nrr1DRZugKbzY+1SfU/l72qiZJIcN3OVTDaHihRx0651tqqrdcU0hF0ax7snyyOt/N4f/nb1itWK919BYkFZL+wEyqMt5kPldKGEPdCJp8T1Jiunme6BG6JIxe071SyYyJFlG75ainTs0LRUapLYOkIk63zTUDzw5Ro9Y9jK/qev/tbRb56wS2H5/AiqcvNjVRdTO5G61RapnFJ7kzMJfy1WTqY+t0Zx2Tbphgmj3DtMszSbCX23VMM7v2xgh/ne3fY0SB1zhR3h9abwChp7R1bZ8e9/43ee+NPDWpJWZH0Ar17zoy76PBvrmWR/VCslIJEi4DiCxg0NpmsL6IbPKSnoHKQCl4oquuSqGYPJ/rR2T3l1vV5hZtPQPdDnChhjmSd/7y9+8+D/e0lLsivy6Z9x3Zrt09BWzebGyRxIMwvU/kjExH8BVq6LFFYgVfn2Qob+ZRaUdclGORFnJZza9bzKxHIVYSCLbAKwsZgiNzaKR6Ikuawk1JJS9ATzU+d+ntb3fv8//sHJJ8d2WVqSG+3ASLUykG2E7pPLF5pZoNWskgUMZEVDVNDYfvrXP/fkLz526zs/fMC+FePQ8RVIEgvIug0VbmpYPnNNT5X8dDohI8hJZ5Dwc6hyw4E2d1cN9NgEMYnNyHCTVC2cI1viiU8//D/u/e/f15IceuwKNBbGsaaRNvD3BF/qSQi9EUeb1SW9wy4vhhjOAMTyc/bu337gW8MHFi8fvvvvvvOGy2++0F5CGTjbYwEj0ddcFYoMoRcxyRebYHtc/4eoIOaitJbu+I3N0JOgJC+LNl6qAIsVs/SVQ3/x1//lztELVsvQirQiuwKNhJAT8oIvKXeeNr4z9RaoS0chlCNgITfiXvk9yBZ47dHRHb/1N3cO7x2eb6746Fve9fbrr9h59eLoLMTW+tij6A2SyLj4J7k72BXBVRlkWymVFbNqahzwoR70wOIF89yXH/vLb//RQ+Nj0jLsikePxgipZ8biV6A+SeYqLWVMn/nZDnkghx8LpvPqSZXRWtJq+Tn7wH994sHhk2bwv3deOfe2Wy+78s1vv3jHFWeNzmVueBQzjRE6BrBgEdZ4ia77p7l5ziJqGEbHpPhManWEo3zuviPfvOuvvnXswWWNpBVo5B2WVoLVGTv0uM4Q1ehRq/I1xXMa5fQYnZbtycZx5PXbXWQFVf4alUALjsEROIJKvHL/8rcefuhb5UMsOdhjLnjPOW+65M1vOf+SA4sXn233lnbgOi5kyAKyoUMt2B4UnlFlLkx16OfjKf/YW6MRl4/YHz71ymOPPP7wE18/uHKksiv0NmYEH2eN5JJAGEtWGDP0dUhJjrQ1jtiqyU+N+ZlCC9SVTLT+BDsVqLDiVr6kYP11zIocCwU5gAr3QPZk9dT/feHp8oU7insxgCk5PN/suXzX3ovOPe/cvefsOufshXN2z+1Z4I55LQzsXKnSiCpEl4xknsOseBLHj+uV49Wrry4fe/HEkUMvHjr8wyMvPP7yiafGblreo2QUH8iXTkcK1YxAq1P0xCkztRrHOpzXzAKtF05BMC4d9PPSLTFL5LTiCmkMGqIUl30LMwqyFErYAtVJu/TDV54fHDPDJzmEmadZgJlnsQizwIvevfdjl30c8TelAKoAq//2yO8+952X7ElUJ2SXYE/ILtMuSyvQsqyDzjjEVt7eQFYITDnyZVReFAtVI908OfKaIvMzHQBaNRZDNiEviQ43BgIwBoxgqUosqAqsICOMXV09dK8WbnUyUIoDsISG4BxdTcrFQYWFXZEqrzrUcGGO6tplVK/JnkB1Evak7EkkAXldjsBYGtOnyGOfocOK9QvnM/SkmjRqbK+e6nCsnGKz013WQJywsUHvV4B14lGCoSo3IkgVvjivAiykgiyEEhyRpTSmcWUpl9QWSdjloPBSJD2yNiwdr6AV2BOoXpM9ieoE7JKLreSbMUZShcTYyPkp1zkf9UBU99UrV3pIifNq1GdWyug3OYn+IZIPNN1eEzPGtvZuLgMUonehAtzW7cqLL7MgxmGXeyVUpCciPmnoDAnKxAgh9mNAFewy7AnZk7InaE/KLkHLIbzytochzlfkyE5BJql1KIu2GujpJc7TaIm2Q0NZQ58110X0KT6CNryqQJksQLGgKFRE4SEFT2BpneA36BtSDeyydXVZN4YR6+0KJVuNrPdcS9YuQUvR/MR2ZsFK1gfnIf3Ipslpqsw0JESmnfpMH4DaRqjbkaWNqsFQ0Wnq+mfq3lMT1/F4ngQjly2UJa2MJQBLkbCGNHCjZKjqxRsISXCf71mBXYaWFZwXtCzPfkKTvOfIdXFD6KxOrBE9s0z0qWOqw5ElZc6QHvLBvBcSlEBY1aq+Jmwg8BJSgY6IVqHw5UaeC2AsVEkXAJtZRDuGlhXCLmg5Ic4VasNT11n70aMk3TwBPVNJfaYSQJM76zNHhrq/HdGvJSI8UQPV7bSkYBjbmRU2XQoQCSMZqKBK2RXPqdsWyCcPR4hBu4eOo8yVNE6sjpIJ1EZmWa0ahZLYYFuhZ/os0BodWcMONTDEtI06fI+VRLe6wMupeOlxwVAGKmBLaGx9o0hjuU4sU4ylSHpGwBhwBVEbaLJFh6XpcFuNfE/XCNjUo6cHQL3t7p1teZsbkbUJNRtd9wr9iDmGgsiCTGyjdjsLSSMV0BgY0bo0sava+k6PWukXFnWW2XeBhSbUWFXtc1K9pGdq0MOOR6seQLked7JVctdrw1CMmlhnrusKSLQnVjKgKCuCMD5zrQIqpFHYlUHf0tiuhWHk88sY+zxhSPY0Noh1YQjTip7VwNN3BOUk6GiL0NOB3rVjCMGLNfYhMDNOsTbickVjMJiWuuZvcg7k0sfjUB8d1+0cCNsRmvWsPreF6fZcnIAcrc0CqUujX5tqdCaPqvYkhzovmoZrk9vo40FU+XUnGkHGwSKL8GoLVHmh8ei8MK5bxqKmWNPGdEdbE3LN08F72IWH1S3QpLJUiwCdaUh1EupeDCHZDOiOM085prt/BBm3po4gMBYcdApngbwSTMsCCRZICuyIKgi+lt6CzroNzxahh/00aLUM+Go60Z+6zz+4/RowX6G2OXaofSGo6w1q6z4r57Phsc0fO30MVzN3MXnsca7qe5SBcoPJoYtZSQ980gxv81895ejJEBMGEG6/pgmAdYfx6g/HuIl/Xh8fQrvvrNOd5dWPyIGs4lIdVoJjPCP4KCzWMbJ+ILhtPaFimoRdVU8mcC1ua0o814SlHBNl0SaH8a2z57Jzm/y3dWIIra1hTM5QM8JPnxEEV/qgBehZM8YEPIn2BRCT/PgYYcXp0kSERX1OqtPwYA1qG1uV78kFSZpHs44wPq0SpOhRsgZry+OyPkrUkSXKUcZggdycUFJdsyPJegW0zFvGmZ5KGMvpIigSoKwJtS2t2tPd3LeDfqtiLuZr19HzJ2B1DtSj5+hoUPSUm7wURP3H2WlsU94DdJAht/pJoWXHS2ck8pehW17JLp9G1T1qhDd/eNuLrdFtaYssD5OrKxKg5lFpbWmjuH3e0M8zfOJa/9In7ws52YmaWZud5mKfgHx43KW1YBKRlyIKMNZiZzR10qg9JVjPpKolAzXZ8ExVuN443W5eJT3dNo0POk53OcllZMmQTi+26ZSoc99Ag1a3EkAZlY5OzQqERJrQTy2/mVvxb4xNIo2J96jroNxadxr8KXRbnVdX238B/e0lq4TxatWKu7zYVm220trcbvZYdUSdOzW5K6zyXWBupVzzHnR9wtucmLyasvPZ+oK+45ka9GTUp8t/ZUksrRlAjb9fwCfv67B4fe5j0zCknqfU/7Y0MRNnQG3SMlaFRuYqDOWM3ASgEOU1qnydpV0bdNTDcbSl0Glsi0lPpaMrWmWiqFyDs4itnRExoeEGW71FZkJ01ufRkMf2tu5a9K9X4c9l69OIipmNjOVkTEyn4UnNT73Ulx35hYnUvpiYlkwUl+46hFv2A8DN+3DnoTzVzS3e0sj+Z7m2N8dKSFx2iI6tKDVlBnqav9YGnWlATxD5C+uwWvQ5rQT3H66ZZH7UWjXqbp+4tgYsN7W2sWZKhLruoS5H1zjxNpAkK8V7WJur5Mks66N+f6qJhmcq0IPmSYzoae6XPRUSnTLTEMI1yiJesYB1+nJrMbQuGGE1ECiRcVEPr9Kq0JlWt4XkxJlW5PWp+7KRo4kHbVa5rJutLbkRyizQFCwbXguMJiBJuT58O5iw/dvg1wKd6WlIzVQi2WV+0DFhvQ4O1GZC7tfceQg37/fP37Ifdx5qJsM5NVuruYYXeMqI7LMrWo+T3bqI3QtkByP0qwl6PnlfzlhWOXSz+ueStYXnjoyJJWRXzndqrVEaX5yabWikfyb8FE3VFcU88soDoNR5rW1Xa7G2X8zkQRKReSOUl8Y4NRhao5k5xWPVhrxlK3hPzl+bhYv1qeKbdXxYkyKy5ICmDUOr2xid0n0jfN8mowf96Ok4uWv6A4r1Wb9JZKhhEjldlOg0zc3GWaUtIj1R1a8HPZ9ct/NaD4DQSFP2Yyg56joJ+UaA0ZRDx1/byUXeRo89lZUuXOeH3nKiPp7P05du8qEZB2p6P+vXB2iAjhplRJLpyRl2oGcdHRZc98HVa0oCnFMM1TBSTzph2md1uz+b7XKcndBJw64InYbnSmeS1vP38lSOtU3H2hhCl4oAJuptzW6nA6JGu1wbOuhBj82H19Z5WniKeJ9M6dswAnqRtC2u8mm3Ol24QQ90Ui9xeug5Vf/fl5IywO25KfrU/XntutG/N4PMRuGpq6swPm70iH3qvqboTCYsvDkEshtDXe6sG0mY1Pc5u6331DGnPm3cdITrG4Ce0wtnmxjKs+O3X9v9syOSZnxow3lPH26i4enQK8JpdgVyY66DlBL1cf5OMEEz5Jz2598Dmr64+PRIzxlIqLVNEfIK62QYnYmb1vasNvAsruGD3fxsatpY2GzL2Zh2ZG7oJ5hnIBpmCZuOJK3j2XVAiut/mZuOG6Bf4Qob2My+oX8ZJyayGixv0/Ck0wHLaX+S3ETEtGOUvkSuzvSfvQE/rxUUsEX3tta8b/dbs5VWTQy1w94zcOGcmfPG/kihb9B4djtNGPVpBZ/hKuSZPHvsiTk7chgzHJ0qdibNUG/GaoRNOW3sT2BsIW94Hbitjlc3u1a9ueeKM9RsCpo0Haf0jfD7X/9maXab3Wa32W12m91mt9ltdtvw2/8HeAIsx9zVSBgAAAAASUVORK5CYII=";

export interface Env {
  BOT_KV?: KVNamespace;
  AI?: Ai;
  PAPER_MODE?: string;
  FEE_RATE?: string;
  // Set in Cloudflare Dashboard -> Settings -> Variables and Secrets
  API_KEY?: string;
  API_SECRET?: string;
  DASHBOARD_PIN?: string;
  // Optional Twilio SMS alerts
  TWILIO_ACCOUNT_SID?: string;
  TWILIO_AUTH_TOKEN?: string;
  TWILIO_FROM_NUMBER?: string;
  ALERT_PHONE_NUMBER?: string;
  // Optional 100% free push notifications via https://ntfy.sh
  NTFY_TOPIC?: string;
}

interface BotConfig {
  watchlist: string[];
  scoreThreshold: number;
  aPlusThreshold: number;
  rsiMin: number;
  rsiMax: number;
  maxHoldDays: number;
  maxFundingRate: number;
  maxBoostUsd: number;
  antiStopHunt: boolean;
  weeklyHeartbeat: boolean;
}

interface PendingOrder {
  orderId: string;
  symbol: string;
  bidPrice: number;
  qty: number;
  costUsd: number;
  atr: number;
  createdAt: string;
  score: number;
  reasons: string[];
  signals?: string[];
  regime?: 'BULL' | 'BEAR';
}

interface Position {
  symbol: string;
  entryPrice: number;
  qty: number;
  costUsd: number;
  boostedUsd: number;
  stopLoss: number;
  stopLossOrderId?: string;
  highestPrice: number;
  partialTaken: boolean;
  isAPlus: boolean;
  openedAt: string;
  entryScore: number;
  reasons: string[];
  signals?: string[];
  regime?: 'BULL' | 'BEAR';
}

interface BacktestSummary {
  symbol: string;
  timeframe: string;
  days: number;
  ranAt: string;
  startUsd: number;
  endUsd: number;
  returnPct: number;
  buyHoldPct: number;
  trades: number;
  winRatePct: number;
  maxDrawdownPct: number;
}

interface HistoryEntry {
  time: string;
  action: 'BUY' | 'BOOST' | 'PARTIAL' | 'SELL' | 'VETO' | 'CANCEL' | 'ERROR' | 'INFO';
  symbol: string;
  qty?: number;
  price: number;
  feeUsd?: number;
  pnlUsd?: number;
  note: string;
}

interface CoreState {
  config: BotConfig;
  cashUsd: number;
  boostReserveUsd: number;
  peakEquityUsd: number;
  equityCurve: Array<{ t: string; v: number }>;
  btcMacro: { bullish: boolean; price: number; ema20: number; ema50: number; distPct: number } | null;
  paused: boolean;
  circuitBreakerTripped: boolean;
  pendingOrder: PendingOrder | null;
  position: Position | null;
  lastRun: string;
  lastNewsCheck: string;
  lastHeartbeat: string;
  lastScan: Record<string, { price: number; score: number; rsPct: number; fundingPct: number | null; spreadPct: number | null; reasons: string[] }>;
  lastBacktest: BacktestSummary | null;
  multiBacktest: BacktestSummary[];
  history: HistoryEntry[];
}

interface HunterSlot {
  id: string;
  chain: string;
  symbol: string;
  tokenAddress: string;
  pairAddress: string;
  dexUrl: string;
  entryPrice: number;
  currentPrice: number;
  highestPrice: number;
  costUsd: number;
  qty: number;
  moonbagActive: boolean;
  targetMultiple: number;
  targetHoldDays: number;
  safetyBadges: string[];
  thesis: string;
  openedAt: string;
}

interface HunterClosedTrade {
  symbol: string;
  chain: string;
  openedAt: string;
  closedAt: string;
  predictedTarget: string;
  actualResult: string;
  pnlUsd: number;
  returnPct: number;
  postMortem: string;
}

interface ShadowResult {
  time: string;
  symbol: string;
  side: 'LONG' | 'SHORT' | 'BOUNCE' | 'MOONSHOT';
  strategy: string;
  returnPct: number;
  win: boolean;
  note: string;
}

interface HunterShadowBet {
  id: string;
  chain: string;
  symbol: string;
  tokenAddress: string;
  pairAddress: string;
  entryPrice: number;
  currentPrice: number;
  highestPrice: number;
  liqK: number;
  buyRatio: number;
  strategy: string;
  openedAt: string;
}

interface HunterSighting {
  symbol: string;
  price: number;
  chg24: number;
  liqK: number;
  status: string;
}

interface HunterState {
  enabled: boolean;
  cashUsd: number;
  slotSizeUsd: number;
  maxSlots: number;
  minLiquidityUsd: number;
  slots: HunterSlot[];
  closed: HunterClosedTrade[];
  shadowBets: HunterShadowBet[];
  shadowHistory: ShadowResult[];
  learningCurve: number[];
  sightings: HunterSighting[];
  shadowInsights: string[];
  lastScan: string;
  lastSummary: string;
}

interface BearSlot {
  id: string;
  symbol: string;
  side: 'SHORT' | 'BOUNCE';
  strategy: string;
  entryPrice: number;
  currentPrice: number;
  targetPrice: number;
  stopPrice: number;
  costUsd: number;
  reason: string;
  openedAt: string;
}

interface BearClosedTrade {
  symbol: string;
  side: 'SHORT' | 'BOUNCE';
  strategy: string;
  openedAt: string;
  closedAt: string;
  pnlUsd: number;
  returnPct: number;
  note: string;
}

interface BearShadowBet {
  id: string;
  symbol: string;
  side: 'SHORT' | 'BOUNCE';
  strategy: 'shortTrend' | 'shortReject' | 'bounceOversold' | 'bouncePop';
  entryPrice: number;
  currentPrice: number;
  targetPct: number;
  stopPct: number;
  reason: string;
  openedAt: string;
}

interface BearSighting {
  symbol: string;
  price: number;
  rsi: number;
  trend: string;
  signal: string;
}

interface BearState {
  enabled: boolean;
  cashUsd: number;
  slotSizeUsd: number;
  maxSlots: number;
  slots: BearSlot[];
  closed: BearClosedTrade[];
  shadowBets: BearShadowBet[];
  shadowHistory: ShadowResult[];
  learningCurve: number[];
  weights: {
    shortTrend: number;
    shortReject: number;
    bounceOversold: number;
    bouncePop: number;
  };
  sightings: BearSighting[];
  insights: string[];
  lastScan: string;
  lastSummary: string;
}

const DEFAULT_CONFIG: BotConfig = {
  watchlist: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'AVAX/USDT', 'LINK/USDT', 'XRP/USDT'],
  scoreThreshold: 65,
  aPlusThreshold: 85,
  rsiMin: 45,
  rsiMax: 75,
  maxHoldDays: 10,
  maxFundingRate: 0.0005,
  maxBoostUsd: 100,
  antiStopHunt: true,
  weeklyHeartbeat: true,
};

const DEFAULT_CORE: CoreState = {
  config: { ...DEFAULT_CONFIG },
  cashUsd: 100,
  boostReserveUsd: 100,
  peakEquityUsd: 100,
  equityCurve: [{ t: new Date().toISOString(), v: 100 }],
  btcMacro: null,
  paused: false,
  circuitBreakerTripped: false,
  pendingOrder: null,
  position: null,
  lastRun: 'Never',
  lastNewsCheck: 'No check yet',
  lastHeartbeat: 'Never',
  lastScan: {},
  lastBacktest: null,
  multiBacktest: [],
  history: [],
};

const DEFAULT_HUNTER: HunterState = {
  enabled: true,
  cashUsd: 100,
  slotSizeUsd: 20,
  maxSlots: 5,
  minLiquidityUsd: 50000,
  slots: [],
  closed: [],
  shadowBets: [],
  shadowHistory: [],
  learningCurve: [],
  sightings: [],
  shadowInsights: ['Hidden practice lab ready — scans Solana every 15 minutes without touching your $100 bank.'],
  lastScan: 'Never',
  lastSummary: 'Waiting for first Hunter scan.',
};

const DEFAULT_BEAR: BearState = {
  enabled: true,
  cashUsd: 100,
  slotSizeUsd: 25,
  maxSlots: 4,
  slots: [],
  closed: [],
  shadowBets: [],
  shadowHistory: [],
  learningCurve: [],
  weights: {
    shortTrend: 55,
    shortReject: 55,
    bounceOversold: 50,
    bouncePop: 50,
  },
  sightings: [],
  insights: ['Down-market practice lab ready — watches for shorts and quick bounces every 15 minutes.'],
  lastScan: 'Never',
  lastSummary: 'Waiting for first Bear scan.',
};

// In-memory fallback so the app NEVER crashes even before BOT_KV is bound
let MEM_CORE: CoreState | null = null;
let MEM_HUNTER: HunterState | null = null;

async function loadCore(env: Env): Promise<CoreState> {
  if (!env.BOT_KV) return MEM_CORE ? structuredClone(MEM_CORE) : structuredClone(DEFAULT_CORE);
  const raw = await env.BOT_KV.get('STATE');
  if (!raw) return structuredClone(DEFAULT_CORE);
  const parsed = JSON.parse(raw);
  return {
    ...structuredClone(DEFAULT_CORE),
    ...parsed,
    config: { ...DEFAULT_CONFIG, ...(parsed.config || {}) },
  };
}

async function saveCore(env: Env, state: CoreState) {
  MEM_CORE = structuredClone(state);
  if (env.BOT_KV) await env.BOT_KV.put('STATE', JSON.stringify(state));
}

let MEM_BEAR: BearState | null = null;

async function loadHunter(env: Env): Promise<HunterState> {
  if (!env.BOT_KV) return MEM_HUNTER ? structuredClone(MEM_HUNTER) : structuredClone(DEFAULT_HUNTER);
  const raw = await env.BOT_KV.get('HUNTER_STATE');
  if (!raw) return structuredClone(DEFAULT_HUNTER);
  const parsed = JSON.parse(raw);
  return {
    ...structuredClone(DEFAULT_HUNTER),
    ...parsed,
    shadowBets: Array.isArray(parsed.shadowBets) ? parsed.shadowBets : [],
    shadowHistory: Array.isArray(parsed.shadowHistory) ? parsed.shadowHistory : [],
    learningCurve: Array.isArray(parsed.learningCurve) ? parsed.learningCurve : [],
    sightings: Array.isArray(parsed.sightings) ? parsed.sightings : [],
    shadowInsights: Array.isArray(parsed.shadowInsights) && parsed.shadowInsights.length ? parsed.shadowInsights : DEFAULT_HUNTER.shadowInsights,
  };
}

async function saveHunter(env: Env, state: HunterState) {
  MEM_HUNTER = structuredClone(state);
  if (env.BOT_KV) await env.BOT_KV.put('HUNTER_STATE', JSON.stringify(state));
}

async function loadBear(env: Env): Promise<BearState> {
  if (!env.BOT_KV) return MEM_BEAR ? structuredClone(MEM_BEAR) : structuredClone(DEFAULT_BEAR);
  const raw = await env.BOT_KV.get('BEAR_STATE');
  if (!raw) return structuredClone(DEFAULT_BEAR);
  const parsed = JSON.parse(raw);
  return {
    ...structuredClone(DEFAULT_BEAR),
    ...parsed,
    weights: { ...DEFAULT_BEAR.weights, ...(parsed.weights || {}) },
    slots: Array.isArray(parsed.slots) ? parsed.slots : [],
    closed: Array.isArray(parsed.closed) ? parsed.closed : [],
    shadowBets: Array.isArray(parsed.shadowBets) ? parsed.shadowBets : [],
    shadowHistory: Array.isArray(parsed.shadowHistory) ? parsed.shadowHistory : [],
    learningCurve: Array.isArray(parsed.learningCurve) ? parsed.learningCurve : [],
    sightings: Array.isArray(parsed.sightings) ? parsed.sightings : [],
    insights: Array.isArray(parsed.insights) && parsed.insights.length ? parsed.insights : DEFAULT_BEAR.insights,
  };
}

async function saveBear(env: Env, state: BearState) {
  MEM_BEAR = structuredClone(state);
  if (env.BOT_KV) await env.BOT_KV.put('BEAR_STATE', JSON.stringify(state));
}

// --- SELF-LEARNING BRAIN & TRADE JOURNAL (v7) ---
interface SignalWeights {
  uptrend: number;
  breakout: number;
  volume: number;
  rsi: number;
  fng: number;
}

interface JournalEntry {
  time: string;
  source: 'CORE' | 'HUNTER' | 'STUDY';
  symbol: string;
  regime: 'BULL' | 'BEAR';
  signals: string[];
  pnlPct: number;
  win: boolean;
  note: string;
}

interface BrainState {
  weights: {
    BULL: SignalWeights;
    BEAR: SignalWeights;
  };
  journal: JournalEntry[];
  insights: string[];
  totalSamples: number;
  lastRecalibrated: string;
}

const DEFAULT_WEIGHTS: SignalWeights = {
  uptrend: 25,
  breakout: 25,
  volume: 20,
  rsi: 15,
  fng: 15,
};

const DEFAULT_BRAIN: BrainState = {
  weights: {
    BULL: { ...DEFAULT_WEIGHTS },
    BEAR: { ...DEFAULT_WEIGHTS },
  },
  journal: [],
  insights: ['No lessons yet — tap "Study 110d History" or let paper trades close to start learning.'],
  totalSamples: 0,
  lastRecalibrated: 'Never',
};

let MEM_BRAIN: BrainState | null = null;

async function loadBrain(env: Env): Promise<BrainState> {
  if (!env.BOT_KV) return MEM_BRAIN ? structuredClone(MEM_BRAIN) : structuredClone(DEFAULT_BRAIN);
  const raw = await env.BOT_KV.get('BRAIN_STATE');
  if (!raw) return structuredClone(DEFAULT_BRAIN);
  const parsed = JSON.parse(raw);
  return {
    ...structuredClone(DEFAULT_BRAIN),
    ...parsed,
    weights: {
      BULL: { ...DEFAULT_WEIGHTS, ...(parsed?.weights?.BULL || {}) },
      BEAR: { ...DEFAULT_WEIGHTS, ...(parsed?.weights?.BEAR || {}) },
    },
  };
}

async function saveBrain(env: Env, brain: BrainState) {
  MEM_BRAIN = structuredClone(brain);
  if (env.BOT_KV) await env.BOT_KV.put('BRAIN_STATE', JSON.stringify(brain));
}

const SIGNAL_LABELS: Record<keyof SignalWeights, string> = {
  uptrend: '4H Uptrend',
  breakout: '48H Breakout',
  volume: 'Volume Surge',
  rsi: 'RSI Sweet Spot',
  fng: 'Fear & Greed',
};

function recalibrateBrain(brain: BrainState): string[] {
  const newInsights: string[] = [];
  const keys: Array<keyof SignalWeights> = ['uptrend', 'breakout', 'volume', 'rsi', 'fng'];

  for (const regime of ['BULL', 'BEAR'] as const) {
    const entries = brain.journal.filter(j => j.regime === regime && j.signals.length > 0);
    if (entries.length < 6) continue;

    for (const k of keys) {
      const matching = entries.filter(e => e.signals.includes(k));
      if (matching.length < 3) continue;
      const wins = matching.filter(e => e.win).length;
      const winRate = Math.round((wins / matching.length) * 100);
      const curr = brain.weights[regime][k];

      if (winRate >= 55 && curr < 35) {
        brain.weights[regime][k] = Math.min(35, curr + 2);
        newInsights.push(`Boosted ${SIGNAL_LABELS[k]} in ${regime} markets (${winRate}% win rate over ${matching.length} trades).`);
      } else if (winRate <= 35 && curr > 5) {
        brain.weights[regime][k] = Math.max(5, curr - 2);
        newInsights.push(`Dialed down ${SIGNAL_LABELS[k]} in ${regime} markets (${winRate}% win rate over ${matching.length} trades).`);
      }
    }
  }

  if (newInsights.length) {
    brain.lastRecalibrated = new Date().toISOString();
    brain.insights = [...newInsights, ...brain.insights.filter(i => !i.startsWith('No lessons yet'))].slice(0, 12);
  }
  return newInsights;
}

async function recordBrainLesson(env: Env, entry: JournalEntry) {
  const brain = await loadBrain(env);
  brain.journal.unshift(entry);
  brain.journal = brain.journal.slice(0, 150);
  brain.totalSamples += 1;
  recalibrateBrain(brain);
  await saveBrain(env, brain);
}

async function runBrainHistoryStudy(env: Env, cfg: BotConfig): Promise<{ studied: number; insights: string[] }> {
  const brain = await loadBrain(env);
  const feeRate = Number(env.FEE_RATE || '0.0025');
  const slippage = 0.001;
  let studied = 0;

  for (const symbol of cfg.watchlist.slice(0, 4)) {
    try {
      const candles = await fetchOHLCV(symbol, 240);
      if (candles.length < 70) continue;
      let pos: { entry: number; stop: number; high: number; entryIdx: number; signals: string[]; regime: 'BULL' | 'BEAR' } | null = null;
      const maxHoldBars = cfg.maxHoldDays * 6;

      for (let i = 60; i < candles.length; i++) {
        const slice = candles.slice(i - 60, i + 1);
        const closes = slice.map(c => c[4]);
        const vols = slice.map(c => c[5]);
        const price = closes[closes.length - 1];
        const atr = calcATR(slice, 14);
        const ema20 = calcEMA(closes, 20);
        const ema50 = calcEMA(closes, 50);
        const regime: 'BULL' | 'BEAR' = ema20 > ema50 ? 'BULL' : 'BEAR';

        if (pos) {
          if (price > pos.high) pos.high = price;
          const gainPct = (price - pos.entry) / pos.entry;
          if (gainPct >= 0.06) pos.stop = Math.max(pos.stop, pos.entry * 1.005);
          if (gainPct >= 0.10) pos.stop = Math.max(pos.stop, pos.high - 1.5 * atr);
          if (price <= pos.stop || ((i - pos.entryIdx) >= maxHoldBars && gainPct < 0.01)) {
            const netPct = Number(((gainPct - feeRate * 2 - slippage * 2) * 100).toFixed(1));
            brain.journal.unshift({
              time: new Date(candles[i][0]).toISOString(),
              source: 'STUDY',
              symbol,
              regime: pos.regime,
              signals: pos.signals,
              pnlPct: netPct,
              win: netPct > 0,
              note: `History study (${netPct >= 0 ? '+' : ''}${netPct}%)`,
            });
            brain.totalSamples += 1;
            studied += 1;
            pos = null;
          }
        } else {
          const rsi = calcRSI(closes, 14);
          const avgVol = vols.slice(-21, -1).reduce((a, b) => a + b, 0) / 20;
          const recentHigh = Math.max(...closes.slice(-13, -1));
          const sigs: string[] = [];
          if (price > ema20 && ema20 > ema50) sigs.push('uptrend');
          if (price >= recentHigh * 0.995) sigs.push('breakout');
          if (vols[vols.length - 1] > avgVol * 1.35) sigs.push('volume');
          if (rsi >= cfg.rsiMin && rsi <= cfg.rsiMax) sigs.push('rsi');
          sigs.push('fng');

          const w = brain.weights[regime];
          const score = sigs.reduce((acc, s) => acc + (w[s as keyof SignalWeights] || 0), 0);
          if (score >= cfg.scoreThreshold) {
            pos = { entry: price * (1 + slippage), stop: price - 2 * atr, high: price, entryIdx: i, signals: sigs, regime };
          }
        }
      }
    } catch {}
  }

  brain.journal = brain.journal.slice(0, 150);
  const insights = recalibrateBrain(brain);
  if (!insights.length && studied > 0) {
    const wins = brain.journal.slice(0, studied).filter(j => j.win).length;
    const wr = Math.round((wins / studied) * 100);
    brain.insights = [`Studied ${studied} historical 4H setups (${wr}% win rate). Weights held steady.`, ...brain.insights.filter(i => !i.startsWith('No lessons yet'))].slice(0, 12);
  }
  await saveBrain(env, brain);
  return { studied, insights };
}


// --- Retry Wrapper (2 attempts with short backoff) ---
async function fetchWithRetry(url: string, init?: RequestInit, attempts = 2): Promise<Response> {
  let lastErr: any;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, init);
      if (res.ok || res.status < 500) return res;
      lastErr = new Error(`HTTP ${res.status}`);
    } catch (e) {
      lastErr = e;
    }
    if (i < attempts - 1) await new Promise(r => setTimeout(r, 450));
  }
  throw lastErr;
}

// --- Native Zero-Dependency Kraken REST API Client ---
function toKrakenPair(symbol: string): string {
  const map: Record<string, string> = {
    'BTC/USDT': 'XBTUSDT',
    'ETH/USDT': 'ETHUSDT',
    'SOL/USDT': 'SOLUSDT',
    'AVAX/USDT': 'AVAXUSDT',
    'LINK/USDT': 'LINKUSDT',
    'XRP/USDT': 'XRPUSDT',
    'ADA/USDT': 'ADAUSDT',
    'DOGE/USDT': 'DOGEUSDT',
    'SUI/USDT': 'SUIUSDT',
  };
  return map[symbol.toUpperCase()] || symbol.replace('/', '').replace(/^BTC/, 'XBT').toUpperCase();
}

async function krakenPublic(endpoint: string, params: Record<string, string | number> = {}): Promise<any> {
  const qs = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)])).toString();
  const url = `https://api.kraken.com/0/public/${endpoint}${qs ? '?' + qs : ''}`;
  const res = await fetchWithRetry(url, { headers: { 'User-Agent': 'SwingBot/6.0' } });
  const data: any = await res.json();
  if (data?.error?.length) throw new Error(`Kraken: ${data.error.join(', ')}`);
  return data.result;
}

async function krakenPrivate(env: Env, endpoint: string, params: Record<string, string | number> = {}): Promise<any> {
  if (!env.API_KEY || !env.API_SECRET) throw new Error('Kraken API_KEY / API_SECRET not set in Secrets');
  const path = `/0/private/${endpoint}`;
  const nonce = String(Date.now() * 1000);
  const bodyParams = new URLSearchParams({ nonce, ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])) });
  const postData = bodyParams.toString();

  // SHA256(nonce + postData)
  const enc = new TextEncoder();
  const sha256Buf = await crypto.subtle.digest('SHA-256', enc.encode(nonce + postData));
  const pathBytes = enc.encode(path);
  const shaBytes = new Uint8Array(sha256Buf);
  const msg = new Uint8Array(pathBytes.length + shaBytes.length);
  msg.set(pathBytes, 0);
  msg.set(shaBytes, pathBytes.length);

  // Base64 decode secret -> HMAC-SHA512
  const rawSecret = atob(env.API_SECRET);
  const secretBytes = new Uint8Array(rawSecret.length);
  for (let i = 0; i < rawSecret.length; i++) secretBytes[i] = rawSecret.charCodeAt(i);

  const key = await crypto.subtle.importKey('raw', secretBytes, { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
  const sigBuf = await crypto.subtle.sign('HMAC', key, msg);
  const sigBytes = new Uint8Array(sigBuf);
  let bin = '';
  for (let i = 0; i < sigBytes.length; i++) bin += String.fromCharCode(sigBytes[i]);
  const apiSign = btoa(bin);

  const res = await fetchWithRetry(`https://api.kraken.com${path}`, {
    method: 'POST',
    headers: {
      'API-Key': env.API_KEY,
      'API-Sign': apiSign,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'SwingBot/6.0',
    },
    body: postData,
  });
  const data: any = await res.json();
  if (data?.error?.length) throw new Error(`Kraken Private: ${data.error.join(', ')}`);
  return data.result;
}

// Returns [timestampMs, open, high, low, close, volume]
async function fetchOHLCV(symbol: string, intervalMin: 15 | 60 | 240 | 1440, sinceSec?: number): Promise<number[][]> {
  const pair = toKrakenPair(symbol);
  const params: Record<string, string | number> = { pair, interval: intervalMin };
  if (sinceSec) params.since = Math.floor(sinceSec);
  const res = await krakenPublic('OHLC', params);
  const key = Object.keys(res).find(k => k !== 'last');
  if (!key || !Array.isArray(res[key])) return [];
  return res[key].map((c: any[]) => [
    Number(c[0]) * 1000,
    Number(c[1]),
    Number(c[2]),
    Number(c[3]),
    Number(c[4]),
    Number(c[6]),
  ]);
}

async function fetchTickerWithSpread(symbol: string): Promise<{ last: number; bid: number; ask: number; spreadPct: number }> {
  const pair = toKrakenPair(symbol);
  const res = await krakenPublic('Ticker', { pair });
  const key = Object.keys(res)[0];
  const t = res[key];
  const ask = Number(t.a[0]);
  const bid = Number(t.b[0]);
  const last = Number(t.c[0]);
  const spreadPct = bid > 0 ? ((ask - bid) / bid) * 100 : 0;
  return { last, bid, ask, spreadPct };
}

async function fetchLiveFreeUsd(env: Env): Promise<number> {
  const bal = await krakenPrivate(env, 'Balance');
  return Number(bal?.USDT || bal?.ZUSD || bal?.USD || 0);
}

async function placeLimitBuy(env: Env, symbol: string, qty: number, price: number, userref?: number): Promise<string> {
  const params: Record<string, string | number> = {
    pair: toKrakenPair(symbol),
    type: 'buy',
    ordertype: 'limit',
    price: Number(price.toPrecision(6)),
    volume: Number(qty.toFixed(6)),
    oflags: 'post',
  };
  if (userref) params.userref = userref;
  const res = await krakenPrivate(env, 'AddOrder', params);
  return res?.txid?.[0] || '';
}

async function placeMarketOrder(env: Env, symbol: string, side: 'buy' | 'sell', qty: number): Promise<string> {
  const res = await krakenPrivate(env, 'AddOrder', {
    pair: toKrakenPair(symbol),
    type: side,
    ordertype: 'market',
    volume: Number(qty.toFixed(6)),
  });
  return res?.txid?.[0] || '';
}

async function syncExchangeStopLoss(env: Env, isPaper: boolean, pos: Position, newStop: number): Promise<string | undefined> {
  if (isPaper) return undefined;
  try {
    if (pos.stopLossOrderId) {
      await krakenPrivate(env, 'CancelOrder', { txid: pos.stopLossOrderId }).catch(() => {});
    }
    const res = await krakenPrivate(env, 'AddOrder', {
      pair: toKrakenPair(pos.symbol),
      type: 'sell',
      ordertype: 'stop-loss',
      price: Number(newStop.toPrecision(6)),
      volume: Number(pos.qty.toFixed(6)),
    });
    return res?.txid?.[0] || pos.stopLossOrderId;
  } catch {
    return pos.stopLossOrderId;
  }
}

async function queryKrakenOrder(env: Env, txid: string): Promise<any | null> {
  try {
    const res = await krakenPrivate(env, 'QueryOrders', { txid });
    return res?.[txid] || null;
  } catch {
    return null;
  }
}

// --- Technical Indicators ---
function calcEMA(values: number[], period: number): number {
  if (values.length < period) return values[values.length - 1] ?? 0;
  const k = 2 / (period + 1);
  let ema = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < values.length; i++) ema = values[i] * k + ema * (1 - k);
  return ema;
}

function calcRSI(closes: number[], period = 14): number {
  if (closes.length <= period) return 50;
  let gains = 0, losses = 0;
  for (let i = closes.length - period; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  if (losses === 0) return 100;
  return 100 - 100 / (1 + gains / losses);
}

function calcATR(ohlcv: number[][], period = 14): number {
  const trs: number[] = [];
  for (let i = 1; i < ohlcv.length; i++) {
    const [, , high, low] = ohlcv[i];
    const prevClose = ohlcv[i - 1][4];
    trs.push(Math.max(high - low, Math.abs(high - prevClose), Math.abs(low - prevClose)));
  }
  const slice = trs.slice(-period);
  return slice.length ? slice.reduce((a, b) => a + b, 0) / slice.length : 0;
}

function applyAntiStopHunt(rawStop: number, enabled: boolean): number {
  if (!enabled || rawStop <= 0) return rawStop;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStop)));
  const step = mag >= 100 ? mag / 20 : mag / 10;
  const nearest = Math.round(rawStop / step) * step;
  if (Math.abs(rawStop - nearest) / rawStop < 0.0045) {
    return Number((nearest * 0.9963).toPrecision(6));
  }
  return Number(rawStop.toPrecision(6));
}

async function getFearAndGreed(): Promise<number> {
  try {
    const res = await fetch('https://api.alternative.me/fng/?limit=1');
    const data: any = await res.json();
    return Number(data?.data?.[0]?.value ?? 50);
  } catch {
    return 50;
  }
}

async function getFundingRate(symbol: string): Promise<number | null> {
  try {
    const base = symbol.split('/')[0];
    const res = await fetch(`https://www.okx.com/api/v5/public/funding-rate?instId=${base}-USDT-SWAP`);
    if (!res.ok) return null;
    const data: any = await res.json();
    const rate = Number(data?.data?.[0]?.fundingRate);
    return Number.isFinite(rate) ? rate : null;
  } catch {
    return null;
  }
}

// --- Alerts (Twilio SMS + ntfy.sh Max-Priority) ---
async function sendAlert(
  env: Env,
  message: string,
  opts: { urgent?: boolean; title?: string; clickUrl?: string } = {}
): Promise<string[]> {
  const sent: string[] = [];
  const prefix = opts.urgent ? '[URGENT A+]' : '[SwingBot]';

  if (env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN && env.TWILIO_FROM_NUMBER && env.ALERT_PHONE_NUMBER) {
    try {
      const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_ACCOUNT_SID}/Messages.json`;
      const body = new URLSearchParams({
        To: env.ALERT_PHONE_NUMBER,
        From: env.TWILIO_FROM_NUMBER,
        Body: `${prefix} ${message}`,
      });
      const auth = btoa(`${env.TWILIO_ACCOUNT_SID}:${env.TWILIO_AUTH_TOKEN}`);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (res.ok) sent.push('SMS');
    } catch {}
  }

  if (env.NTFY_TOPIC) {
    try {
      const headers: Record<string, string> = {
        Title: opts.title || (opts.urgent ? 'A+ High-Conviction Setup!' : 'Crypto Swing Bot v8'),
        Priority: opts.urgent ? '5' : '3',
      };
      if (opts.clickUrl) headers['Click'] = opts.clickUrl;
      const res = await fetch(`https://ntfy.sh/${encodeURIComponent(env.NTFY_TOPIC)}`, {
        method: 'POST',
        headers,
        body: message,
      });
      if (res.ok) sent.push('ntfy');
    } catch {}
  }

  return sent;
}

// --- News & Policy RSS + AI Veto ---
async function fetchHeadlines(): Promise<string[]> {
  const feeds = [
    'https://cointelegraph.com/rss',
    'https://www.coindesk.com/arc/outboundfeeds/rss/',
    'https://www.whitehouse.gov/news/feed/',
  ];
  const headlines: string[] = [];
  for (const url of feeds) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'SwingBot/6.0' } });
      if (!res.ok) continue;
      const xml = await res.text();
      const matches = [...xml.matchAll(/<item>[\s\S]*?<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/gi)];
      for (const m of matches.slice(0, 5)) {
        const clean = m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        if (clean) headlines.push(clean);
      }
    } catch {}
  }
  return headlines.slice(0, 14);
}

async function runAINewsVeto(env: Env, symbol: string): Promise<{ veto: boolean; reason: string }> {
  const headlines = await fetchHeadlines();
  if (!headlines.length || !env.AI) return { veto: false, reason: 'CLEAR: No active black-swan risk' };
  const prompt = [
    `Strict crypto risk officer: Bot is about to BUY ${symbol}.`,
    `Only reply VETO if there is an ACTIVE exchange hack, protocol exploit on ${symbol}, or emergency regulatory/macro crash.`,
    `Reply with ONE line starting with "CLEAR:" or "VETO:" followed by an 8-word reason.`,
    `Headlines:\n- ${headlines.join('\n- ')}`,
  ].join('\n');
  try {
    const result: any = await env.AI.run('@cf/meta/llama-3.1-8b-instruct' as any, {
      messages: [
        { role: 'system', content: 'Output only CLEAR: or VETO: followed by a short reason.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 40,
    });
    const text = String(result?.response ?? result?.choices?.[0]?.message?.content ?? 'CLEAR: OK').trim();
    return { veto: text.toUpperCase().startsWith('VETO'), reason: text };
  } catch {
    return { veto: false, reason: 'CLEAR: AI check skipped' };
  }
}

// --- RugCheck Solana Safety Gate (Fail-Closed) ---
async function checkRugCheckSolana(tokenMint: string): Promise<{ safe: boolean; badges: string[]; reason: string }> {
  try {
    const res = await fetchWithRetry(`https://api.rugcheck.xyz/v1/tokens/${tokenMint}/report/summary`, {
      headers: { 'User-Agent': 'SwingBot/6.0' },
    });
    if (!res.ok) return { safe: false, badges: [], reason: 'RugCheck unavailable (fail-closed)' };
    const data: any = await res.json();
    const risks: any[] = Array.isArray(data?.risks) ? data.risks : [];
    const danger = risks.find(r => String(r?.level || '').toLowerCase() === 'danger');
    if (danger) return { safe: false, badges: [], reason: `Danger: ${danger.name || 'High Risk'}` };

    const score = Number(data?.score ?? 9999);
    if (score > 1500) return { safe: false, badges: [], reason: `RugCheck score too high (${score})` };

    const riskNames = risks.map(r => String(r?.name || '').toLowerCase()).join(' ');
    const badges = ['RugCheck: CLEAN'];
    if (!riskNames.includes('mint')) badges.push('Mint Revoked');
    if (!riskNames.includes('freeze')) badges.push('Freeze OK');
    if (!riskNames.includes('unlocked')) badges.push('LP Checked');
    return { safe: true, badges, reason: 'Passed RugCheck' };
  } catch {
    return { safe: false, badges: [], reason: 'RugCheck timeout (fail-closed)' };
  }
}

function recordEquity(state: CoreState, equity: number) {
  const val = Number(equity.toFixed(2));
  if (val > state.peakEquityUsd) state.peakEquityUsd = val;
  state.equityCurve.push({ t: new Date().toISOString(), v: val });
  if (state.equityCurve.length > 60) state.equityCurve = state.equityCurve.slice(-60);
}

// --- CORE BOT 4-HOUR ENGINE ---
async function runCoreCycle(env: Env, appOrigin?: string): Promise<CoreState> {
  const state = await loadCore(env);
  const cfg = state.config;
  state.lastRun = new Date().toISOString();

  // Weekly Sunday Heartbeat
  const now = new Date();
  if (cfg.weeklyHeartbeat && now.getUTCDay() === 0 && now.getUTCHours() === 12) {
    const todayKey = now.toISOString().slice(0, 10);
    if (state.lastHeartbeat !== todayKey) {
      state.lastHeartbeat = todayKey;
      await sendAlert(env, `Weekly Heartbeat: System Healthy! Core Cash $${state.cashUsd.toFixed(2)} | Open: ${state.position ? state.position.symbol : 'None'}`, { title: 'SwingBot Weekly Health' });
    }
  }

  if (state.paused || state.circuitBreakerTripped) {
    await saveCore(env, state);
    return state;
  }

  try {
    const isPaper = env.PAPER_MODE !== 'false';
    const feeRate = Number(env.FEE_RATE || '0.0025');

    // 0. Verify Pending Limit Bid
    if (state.pendingOrder && !isPaper) {
      const pend = state.pendingOrder;
      const order = await queryKrakenOrder(env, pend.orderId);
      const ageHours = (Date.now() - new Date(pend.createdAt).getTime()) / 3600000;

      if (order && (order.status === 'closed' || Number(order.vol_exec || 0) >= pend.qty * 0.95)) {
        const fillPrice = Number(order.price || pend.bidPrice);
        const fillQty = Number(order.vol_exec || pend.qty);
        const initialStop = applyAntiStopHunt(fillPrice - 2.0 * pend.atr, cfg.antiStopHunt);
        const newPos: Position = {
          symbol: pend.symbol,
          entryPrice: fillPrice,
          qty: fillQty,
          costUsd: pend.costUsd,
          boostedUsd: 0,
          stopLoss: initialStop,
          highestPrice: fillPrice,
          partialTaken: false,
          isAPlus: pend.score >= cfg.aPlusThreshold,
          openedAt: state.lastRun,
          entryScore: pend.score,
          reasons: pend.reasons,
        };
        newPos.stopLossOrderId = await syncExchangeStopLoss(env, isPaper, newPos, initialStop);
        state.position = newPos;
        state.pendingOrder = null;
        state.history.unshift({
          time: state.lastRun,
          action: 'BUY',
          symbol: newPos.symbol,
          qty: fillQty,
          price: fillPrice,
          feeUsd: Number((pend.costUsd * feeRate).toFixed(3)),
          note: `Filled! Native 24/7 stop @ $${initialStop.toFixed(2)}`,
        });
        await sendAlert(env, `FILLED ${newPos.symbol} @ $${fillPrice.toFixed(2)} | Stop $${initialStop.toFixed(2)}`, { urgent: newPos.isAPlus, clickUrl: appOrigin });
      } else if (ageHours >= 4) {
        await krakenPrivate(env, 'CancelOrder', { txid: pend.orderId }).catch(() => {});
        state.cashUsd += pend.costUsd;
        state.pendingOrder = null;
        state.history.unshift({ time: state.lastRun, action: 'CANCEL', symbol: pend.symbol, price: pend.bidPrice, note: 'Unfilled limit bid auto-canceled after 4h' });
      }
      await saveCore(env, state);
      return state;
    }

    // 1. Manage Open Position
    if (state.position) {
      const pos = state.position;
      const ohlcv = await fetchOHLCV(pos.symbol, 240);
      const currentPrice = ohlcv[ohlcv.length - 1][4];
      const atr = calcATR(ohlcv, 14);

      if (!isPaper && pos.stopLossOrderId) {
        const stopOrder = await queryKrakenOrder(env, pos.stopLossOrderId);
        if (stopOrder && stopOrder.status === 'closed') {
          const exitPrice = Number(stopOrder.price || pos.stopLoss);
          const gross = pos.qty * exitPrice;
          const feeUsd = Number((gross * feeRate).toFixed(3));
          const netExit = gross - feeUsd;
          const pnlUsd = Number((netExit - pos.costUsd).toFixed(2));
          state.cashUsd += netExit;
          state.position = null;
          state.history.unshift({ time: state.lastRun, action: 'SELL', symbol: pos.symbol, qty: pos.qty, price: exitPrice, feeUsd, pnlUsd, note: 'Exchange-native stop-loss executed' });
          await sendAlert(env, `STOP HIT ${pos.symbol} @ $${exitPrice.toFixed(2)} | PnL: ${pnlUsd >= 0 ? '+' : ''}$${pnlUsd}`);
          recordEquity(state, state.cashUsd);
          await saveCore(env, state);
          return state;
        }
      }

      if (currentPrice > pos.highestPrice) pos.highestPrice = currentPrice;
      const gainPct = (currentPrice - pos.entryPrice) / pos.entryPrice;
      const heldHours = (Date.now() - new Date(pos.openedAt).getTime()) / 3600000;
      const prevStop = pos.stopLoss;

      if (gainPct >= 0.06) pos.stopLoss = Math.max(pos.stopLoss, applyAntiStopHunt(pos.entryPrice * 1.005, cfg.antiStopHunt));

      if (gainPct >= 0.10 && !pos.partialTaken) {
        const halfQty = pos.qty * 0.5;
        const halfCost = pos.costUsd * 0.5;
        if (!isPaper) {
          if (pos.stopLossOrderId) await krakenPrivate(env, 'CancelOrder', { txid: pos.stopLossOrderId }).catch(() => {});
          await placeMarketOrder(env, pos.symbol, 'sell', halfQty);
        }
        const gross = halfQty * currentPrice;
        const feeUsd = Number((gross * feeRate).toFixed(3));
        const net = gross - feeUsd;
        const pnl = Number((net - halfCost).toFixed(2));
        state.cashUsd += net;
        pos.qty -= halfQty;
        pos.costUsd -= halfCost;
        pos.partialTaken = true;
        pos.stopLoss = Math.max(pos.stopLoss, applyAntiStopHunt(pos.entryPrice * 1.01, cfg.antiStopHunt));
        pos.stopLossOrderId = await syncExchangeStopLoss(env, isPaper, pos, pos.stopLoss);
        state.history.unshift({ time: state.lastRun, action: 'PARTIAL', symbol: pos.symbol, qty: halfQty, price: currentPrice, feeUsd, pnlUsd: pnl, note: 'Banked 50% at +10%; runner trailing risk-free' });
        await sendAlert(env, `PARTIAL 50% ${pos.symbol} @ $${currentPrice.toFixed(2)} (+$${pnl})`);
      }

      if (gainPct >= 0.10) pos.stopLoss = Math.max(pos.stopLoss, applyAntiStopHunt(pos.highestPrice - 1.5 * atr, cfg.antiStopHunt));
      if (pos.stopLoss > prevStop * 1.002) pos.stopLossOrderId = await syncExchangeStopLoss(env, isPaper, pos, pos.stopLoss);

      const timeStopHit = heldHours >= cfg.maxHoldDays * 24 && gainPct < 0.01;
      if (currentPrice <= pos.stopLoss || timeStopHit) {
        if (!isPaper) {
          if (pos.stopLossOrderId) await krakenPrivate(env, 'CancelOrder', { txid: pos.stopLossOrderId }).catch(() => {});
          await placeMarketOrder(env, pos.symbol, 'sell', pos.qty);
        }
        const gross = pos.qty * currentPrice;
        const feeUsd = Number((gross * feeRate).toFixed(3));
        const netExit = gross - feeUsd;
        const pnlUsd = Number((netExit - pos.costUsd).toFixed(2));
        state.cashUsd += netExit;
        state.position = null;
        state.history.unshift({
          time: state.lastRun,
          action: 'SELL',
          symbol: pos.symbol,
          qty: pos.qty,
          price: currentPrice,
          feeUsd,
          pnlUsd,
          note: timeStopHit ? `${cfg.maxHoldDays}d dead-money exit` : `Stop triggered @ $${pos.stopLoss.toFixed(2)}`,
        });
        await sendAlert(env, `SELL ${pos.symbol} @ $${currentPrice.toFixed(2)} | PnL: ${pnlUsd >= 0 ? '+' : ''}$${pnlUsd}`);
        await recordBrainLesson(env, {
          time: state.lastRun,
          source: 'CORE',
          symbol: pos.symbol,
          regime: pos.regime || (state.btcMacro?.bullish ? 'BULL' : 'BEAR'),
          signals: pos.signals || [],
          pnlPct: Number((gainPct * 100).toFixed(1)),
          win: pnlUsd > 0,
          note: timeStopHit ? 'Time-stop exit' : 'Stop-loss exit',
        });
      }

      const eq = state.cashUsd + (state.position ? state.position.qty * currentPrice : 0);
      recordEquity(state, eq);
      if (eq <= state.peakEquityUsd * 0.90) {
        state.circuitBreakerTripped = true;
        state.history.unshift({ time: state.lastRun, action: 'INFO', symbol: 'SYSTEM', price: 0, note: '10% drawdown circuit breaker tripped.' });
        await sendAlert(env, `ALERT: 10% drawdown circuit breaker tripped ($${eq.toFixed(2)}). Bot paused.`, { urgent: true });
      }
      state.history = state.history.slice(0, 60);
      await saveCore(env, state);
      return state;
    }

    // 2. BTC Macro Regime Filter
    const btcDaily = await fetchOHLCV('BTC/USDT', 1440);
    const btcCloses = btcDaily.slice(-65).map(c => c[4]);
    const btcPrice = btcCloses[btcCloses.length - 1];
    const btcEma20 = calcEMA(btcCloses, 20);
    const btcEma50 = calcEMA(btcCloses, 50);
    const btcBullish = btcEma20 > btcEma50;
    const distPct = Number((((btcEma20 - btcEma50) / btcEma50) * 100).toFixed(2));
    state.btcMacro = { bullish: btcBullish, price: btcPrice, ema20: btcEma20, ema50: btcEma50, distPct };
    const btc7dReturn = (btcPrice - btcCloses[btcCloses.length - 8]) / btcCloses[btcCloses.length - 8];
    const fng = await getFearAndGreed();
    recordEquity(state, state.cashUsd);

    if (!btcBullish) {
      state.lastScan = { BTC_REGIME: { price: btcPrice, score: 0, rsPct: 0, fundingPct: null, spreadPct: null, reasons: [`BTC Daily downtrend (${distPct}% EMA gap) — cash mode`] } };
      await saveCore(env, state);
      return state;
    }

    // 3. Score Watchlist + Bid-Ask Spread Check (using Adaptive Brain Weights)
    const brain = await loadBrain(env);
    const activeRegime: 'BULL' | 'BEAR' = btcBullish ? 'BULL' : 'BEAR';
    const w = brain.weights[activeRegime];
    let best: { symbol: string; price: number; atr: number; score: number; rsPct: number; reasons: string[]; signals: string[] } | null = null;
    state.lastScan = {};

    for (const symbol of cfg.watchlist) {
      try {
        const [ohlcv, ticker, funding] = await Promise.all([
          fetchOHLCV(symbol, 240),
          fetchTickerWithSpread(symbol),
          getFundingRate(symbol),
        ]);
        const recent = ohlcv.slice(-65);
        const closes = recent.map(c => c[4]);
        const volumes = recent.map(c => c[5]);
        const price = closes[closes.length - 1];
        const ema20 = calcEMA(closes, 20);
        const ema50 = calcEMA(closes, 50);
        const rsi = calcRSI(closes, 14);
        const atr = calcATR(recent, 14);
        const avgVol = volumes.slice(-21, -1).reduce((a, b) => a + b, 0) / 20;
        const recentHigh = Math.max(...closes.slice(-13, -1));
        const coin7dReturn = (price - closes[closes.length - 43]) / closes[closes.length - 43];
        const rsPct = Number(((coin7dReturn - btc7dReturn) * 100).toFixed(1));
        const fundingPct = funding !== null ? Number((funding * 100).toFixed(4)) : null;
        const spreadPct = Number(ticker.spreadPct.toFixed(3));

        let score = 0;
        const reasons: string[] = [];
        const signals: string[] = [];
        if (price > ema20 && ema20 > ema50) { score += w.uptrend; reasons.push('4H Uptrend'); signals.push('uptrend'); }
        if (price >= recentHigh * 0.995) { score += w.breakout; reasons.push('48H Breakout'); signals.push('breakout'); }
        if (volumes[volumes.length - 1] > avgVol * 1.35) { score += w.volume; reasons.push('Volume Surge'); signals.push('volume'); }
        if (rsi >= cfg.rsiMin && rsi <= cfg.rsiMax) { score += w.rsi; reasons.push(`RSI ${rsi.toFixed(0)}`); signals.push('rsi'); }
        if (fng < 80) { score += w.fng; reasons.push(`F&G ${fng}`); signals.push('fng'); }
        if (rsPct > 1.5) reasons.push(`RS +${rsPct}%`);

        if (funding !== null && funding > cfg.maxFundingRate) {
          score -= 30;
          reasons.push(`High Funding ${fundingPct}%`);
        } else if (fundingPct !== null) {
          reasons.push(`Funding ${fundingPct}%`);
        }

        if (spreadPct > 0.20) {
          score -= 25;
          reasons.push(`Wide Spread ${spreadPct}%`);
        }

        state.lastScan[symbol] = { price, score, rsPct, fundingPct, spreadPct, reasons };
        if (score >= cfg.scoreThreshold && (!best || score > best.score || (score === best.score && rsPct > best.rsPct))) {
          best = { symbol, price, atr, score, rsPct, reasons, signals };
        }
      } catch {}
    }

    // 4. AI Veto + Live Balance Sync + Execution
    if (best) {
      if (!isPaper) {
        const liveFree = await fetchLiveFreeUsd(env);
        state.cashUsd = Math.min(state.cashUsd, liveFree);
      }
      if (state.cashUsd >= 15) {
        const vetoCheck = await runAINewsVeto(env, best.symbol);
        state.lastNewsCheck = `${best.symbol}: ${vetoCheck.reason}`;

        if (vetoCheck.veto) {
          state.history.unshift({ time: state.lastRun, action: 'VETO', symbol: best.symbol, price: best.price, note: vetoCheck.reason });
          await sendAlert(env, `AI VETO blocked ${best.symbol}: ${vetoCheck.reason}`);
          state.history = state.history.slice(0, 60);
          await saveCore(env, state);
          return state;
        }

        const isAPlus = best.score >= cfg.aPlusThreshold && best.rsPct >= 1.5;
        const bidPrice = best.price * 0.9995;
        const spendUsd = state.cashUsd * 0.98;
        const feeUsd = Number((spendUsd * feeRate).toFixed(3));
        const qty = (spendUsd - feeUsd) / bidPrice;
        const userref = Math.floor(Date.now() / 14400000) % 2147483647;

        if (!isPaper) {
          const orderId = await placeLimitBuy(env, best.symbol, qty, bidPrice, userref);
          state.cashUsd -= spendUsd;
          state.pendingOrder = { orderId, symbol: best.symbol, bidPrice, qty, costUsd: spendUsd, atr: best.atr, createdAt: state.lastRun, score: best.score, reasons: best.reasons };
          state.history.unshift({ time: state.lastRun, action: 'INFO', symbol: best.symbol, price: bidPrice, note: `Limit bid placed (ID ${orderId})` });
          await sendAlert(env, `${isAPlus ? 'A+ SETUP! Tap to Boost: ' : ''}BID ${best.symbol} @ $${bidPrice.toFixed(2)} (Score ${best.score}/100)`, { urgent: isAPlus, clickUrl: appOrigin });
        } else {
          const stopLoss = applyAntiStopHunt(bidPrice - 2.0 * best.atr, cfg.antiStopHunt);
          state.cashUsd -= spendUsd;
          state.position = {
            symbol: best.symbol,
            entryPrice: bidPrice,
            qty,
            costUsd: spendUsd,
            boostedUsd: 0,
            stopLoss,
            highestPrice: bidPrice,
            partialTaken: false,
            isAPlus,
            openedAt: state.lastRun,
            entryScore: best.score,
            reasons: best.reasons,
            signals: best.signals,
            regime: activeRegime,
          };
          state.history.unshift({ time: state.lastRun, action: 'BUY', symbol: best.symbol, qty, price: bidPrice, feeUsd, note: `${isAPlus ? 'A+ SETUP | ' : ''}Score ${best.score} | ${best.reasons.join(', ')}` });
          await sendAlert(env, `${isAPlus ? 'A+ SETUP! Tap to Boost: ' : '[PAPER] '}BUY ${best.symbol} @ $${bidPrice.toFixed(2)} | Stop $${stopLoss.toFixed(2)}`, { urgent: isAPlus, clickUrl: appOrigin });
        }
      }
    }

    state.history = state.history.slice(0, 60);
    await saveCore(env, state);
    return state;
  } catch (err: any) {
    const msg = String(err?.message || err || 'Unknown error').slice(0, 140);
    state.history.unshift({ time: state.lastRun, action: 'ERROR', symbol: 'SYSTEM', price: 0, note: msg });
    state.history = state.history.slice(0, 60);
    await saveCore(env, state);
    await sendAlert(env, `ERROR during 4H cycle: ${msg}`);
    return state;
  }
}


// --- HELPER: Rolling Win Rate Snapshot ---
function pushLearningPoint(curve: number[], history: ShadowResult[]) {
  if (!history.length) return;
  const recent = history.slice(0, 12);
  const wins = recent.filter(r => r.win).length;
  const wr = Math.round((wins / recent.length) * 100);
  curve.push(wr);
  if (curve.length > 30) curve.splice(0, curve.length - 30);
}

// --- BEAR BOT: DOWN-MARKET SPECIALIST (SHORTS + QUICK BOUNCES + QUIET SHADOW LAB) ---
async function runBearCycle(env: Env): Promise<BearState> {
  const bear = await loadBear(env);
  bear.lastScan = new Date().toISOString();
  if (!bear.enabled) {
    await saveBear(env, bear);
    return bear;
  }

  const coins = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'AVAX/USDT'];
  const prices: Record<string, { price: number; ema20: number; ema50: number; rsi: number; chg1h: number }> = {};
  bear.sightings = [];

  try {
    // 1. Fetch fresh 1H candles for all 4 coins (4 Kraken calls total)
    for (const sym of coins) {
      try {
        const candles = await fetchOHLCV(sym, 60);
        if (candles.length < 55) continue;
        const recent = candles.slice(-60);
        const closes = recent.map(c => c[4]);
        const price = closes[closes.length - 1];
        const prev = closes[closes.length - 2] || price;
        const ema20 = calcEMA(closes, 20);
        const ema50 = calcEMA(closes, 50);
        const rsi = calcRSI(closes, 14);
        const chg1h = ((price - prev) / prev) * 100;
        prices[sym] = { price, ema20, ema50, rsi, chg1h };

        const trend = price < ema20 && ema20 < ema50 ? 'Downtrend' : price > ema20 && ema20 > ema50 ? 'Uptrend' : 'Choppy';
        let signal = 'Watching';
        if (price < ema20 && ema20 < ema50 && rsi >= 48 && rsi <= 68) signal = 'SHORT Rally';
        else if (price < ema20 && chg1h < -0.6 && rsi > 35) signal = 'SHORT Drop';
        else if (rsi <= 32) signal = 'BOUNCE Oversold';
        else if (rsi <= 40 && chg1h > 0.4) signal = 'BOUNCE Reversal';

        bear.sightings.push({ symbol: sym.replace('/USDT', ''), price, rsi: Math.round(rsi), trend, signal });
      } catch {}
    }

    // 2. Grade & Update Active Shadow Practice Bets (Does NOT affect Bear's $100 bank)
    const keepShadows: BearShadowBet[] = [];
    let closedAnyShadow = false;
    for (const sb of bear.shadowBets) {
      const info = prices[sb.symbol];
      if (!info) { keepShadows.push(sb); continue; }
      sb.currentPrice = info.price;
      const rawPct = ((info.price - sb.entryPrice) / sb.entryPrice) * 100;
      const movePct = sb.side === 'SHORT' ? -rawPct : rawPct;
      const ageHrs = (Date.now() - new Date(sb.openedAt).getTime()) / 3600000;

      if (movePct >= sb.targetPct || movePct <= -sb.stopPct || ageHrs >= 10) {
        const win = movePct > 0.15;
        const netPct = Number((movePct - 0.2).toFixed(2));
        bear.shadowHistory.unshift({
          time: bear.lastScan,
          symbol: sb.symbol.replace('/USDT', ''),
          side: sb.side,
          strategy: sb.strategy,
          returnPct: netPct,
          win,
          note: movePct >= sb.targetPct ? `Hit +${sb.targetPct}% target` : movePct <= -sb.stopPct ? `Stopped at -${sb.stopPct}%` : `10h time exit (${netPct >= 0 ? '+' : ''}${netPct}%)`,
        });
        // Nudge strategy weight up or down
        const delta = win ? 3 : -3;
        bear.weights[sb.strategy] = Math.max(15, Math.min(90, bear.weights[sb.strategy] + delta));
        closedAnyShadow = true;
      } else {
        keepShadows.push(sb);
      }
    }
    bear.shadowBets = keepShadows;

    // 3. Open New Hidden Shadow Practice Bets (up to 6 active at once)
    for (const sym of coins) {
      if (bear.shadowBets.length >= 6) break;
      const info = prices[sym];
      if (!info) continue;
      if (bear.shadowBets.some(b => b.symbol === sym)) continue;

      let side: 'SHORT' | 'BOUNCE' | null = null;
      let strategy: BearShadowBet['strategy'] | null = null;
      let reason = '';

      if (info.price < info.ema20 && info.ema20 < info.ema50 && info.rsi >= 45 && info.rsi <= 68) {
        side = 'SHORT';
        strategy = 'shortReject';
        reason = `Rally into downtrend ceiling (RSI ${info.rsi.toFixed(0)})`;
      } else if (info.price < info.ema20 && info.chg1h < -0.45 && info.rsi > 32) {
        side = 'SHORT';
        strategy = 'shortTrend';
        reason = `Sliding below trend (${info.chg1h.toFixed(1)}% 1H)`;
      } else if (info.rsi <= 34) {
        side = 'BOUNCE';
        strategy = 'bounceOversold';
        reason = `Oversold dip (RSI ${info.rsi.toFixed(0)}) — quick bounce`;
      } else if (info.rsi <= 44 && info.chg1h > 0.35) {
        side = 'BOUNCE';
        strategy = 'bouncePop';
        reason = `Early bounce pop (+${info.chg1h.toFixed(1)}% 1H)`;
      }

      if (side && strategy) {
        bear.shadowBets.unshift({
          id: `sb_${Date.now()}_${sym}`,
          symbol: sym,
          side,
          strategy,
          entryPrice: info.price,
          currentPrice: info.price,
          targetPct: 2.0,
          stopPct: 1.6,
          reason,
          openedAt: bear.lastScan,
        });
      }
    }

    // 4. Manage Active Bear Paper-Bank Slots ($25 each)
    const keepSlots: BearSlot[] = [];
    for (const slot of bear.slots) {
      const info = prices[slot.symbol];
      if (!info) { keepSlots.push(slot); continue; }
      slot.currentPrice = info.price;
      const rawPct = (info.price - slot.entryPrice) / slot.entryPrice;
      const gainPct = slot.side === 'SHORT' ? -rawPct : rawPct;
      const ageHrs = (Date.now() - new Date(slot.openedAt).getTime()) / 3600000;

      const hitTarget = slot.side === 'SHORT' ? info.price <= slot.targetPrice : info.price >= slot.targetPrice;
      const hitStop = slot.side === 'SHORT' ? info.price >= slot.stopPrice : info.price <= slot.stopPrice;
      const timeOut = ageHrs >= 24;

      if (hitTarget || hitStop || timeOut) {
        const netPct = gainPct - 0.0025;
        const exitVal = Math.max(0, slot.costUsd * (1 + netPct));
        const pnlUsd = Number((exitVal - slot.costUsd).toFixed(2));
        bear.cashUsd += exitVal;
        bear.closed.unshift({
          symbol: slot.symbol.replace('/USDT', ''),
          side: slot.side,
          strategy: slot.strategy,
          openedAt: slot.openedAt,
          closedAt: bear.lastScan,
          pnlUsd,
          returnPct: Number((netPct * 100).toFixed(1)),
          note: hitTarget ? 'Hit profit target!' : hitStop ? 'Safety stop triggered' : '24h time exit',
        });
      } else {
        keepSlots.push(slot);
      }
    }
    bear.slots = keepSlots;

    // 5. Open a Real Paper-Bank Bet ($25) only on High-Trust Setups
    if (bear.slots.length < bear.maxSlots && bear.cashUsd >= bear.slotSizeUsd) {
      for (const sb of bear.shadowBets) {
        if (bear.slots.some(s => s.symbol === sb.symbol)) continue;
        const trust = bear.weights[sb.strategy];
        if (trust >= 52) {
          bear.cashUsd -= bear.slotSizeUsd;
          const targetPrice = sb.side === 'SHORT' ? sb.entryPrice * 0.972 : sb.entryPrice * 1.028;
          const stopPrice = sb.side === 'SHORT' ? sb.entryPrice * 1.02 : sb.entryPrice * 0.98;
          bear.slots.unshift({
            id: `bs_${Date.now()}`,
            symbol: sb.symbol,
            side: sb.side,
            strategy: sb.strategy,
            entryPrice: sb.entryPrice,
            currentPrice: sb.entryPrice,
            targetPrice,
            stopPrice,
            costUsd: bear.slotSizeUsd,
            reason: sb.reason,
            openedAt: bear.lastScan,
          });
          break;
        }
      }
    }

    // 6. Update Learning Curve & Plain-English Insights
    bear.shadowHistory = bear.shadowHistory.slice(0, 60);
    bear.closed = bear.closed.slice(0, 40);
    if (closedAnyShadow || (!bear.learningCurve.length && bear.shadowHistory.length)) {
      pushLearningPoint(bear.learningCurve, bear.shadowHistory);
    }

    const stratNames: Record<string, string> = {
      shortTrend: 'Shorting drops',
      shortReject: 'Shorting weak rallies',
      bounceOversold: 'Buying deep dips',
      bouncePop: 'Riding quick bounces',
    };
    const newInsights: string[] = [];
    for (const k of Object.keys(stratNames)) {
      const list = bear.shadowHistory.filter(h => h.strategy === k);
      if (list.length >= 2) {
        const w = list.filter(h => h.win).length;
        const wr = Math.round((w / list.length) * 100);
        newInsights.push(`${stratNames[k]}: ${wr}% wins (${w}/${list.length} practice bets) — trust ${bear.weights[k as keyof BearState['weights']]}/100.`);
      }
    }
    if (newInsights.length) bear.insights = newInsights;
    bear.lastSummary = `Checked ${bear.sightings.length} coins • ${bear.shadowBets.length} live practice bets running.`;

    await saveBear(env, bear);
    return bear;
  } catch (err: any) {
    bear.lastSummary = `Bear scan note: ${String(err?.message || err).slice(0, 70)}`;
    await saveBear(env, bear);
    return bear;
  }
}

// --- SEPARATE $100 MOONSHOT HUNTER LAB (RugCheck + Wash-Trade Filter + 2x Moonbag) ---
async function runHunterCycle(env: Env): Promise<HunterState> {
  const hunter = await loadHunter(env);
  hunter.lastScan = new Date().toISOString();
  if (!hunter.enabled) {
    await saveHunter(env, hunter);
    return hunter;
  }

  try {
    const remaining: HunterSlot[] = [];
    for (const slot of hunter.slots) {
      try {
        const res = await fetch(`https://api.dexscreener.com/latest/dex/pairs/${slot.chain}/${slot.pairAddress}`);
        const data: any = await res.json();
        const pair = data?.pair || data?.pairs?.[0];
        const px = Number(pair?.priceUsd || slot.currentPrice);
        slot.currentPrice = px;
        if (px > slot.highestPrice) slot.highestPrice = px;

        const multiple = px / slot.entryPrice;
        const heldDays = (Date.now() - new Date(slot.openedAt).getTime()) / 86400000;

        if (multiple >= 2.0 && !slot.moonbagActive) {
          const halfVal = (slot.qty * 0.5) * px;
          hunter.cashUsd += halfVal;
          slot.qty *= 0.5;
          slot.costUsd = 0;
          slot.moonbagActive = true;
          await sendAlert(env, `[HUNTER] ${slot.symbol} hit 2x! Pulled $${halfVal.toFixed(2)} off table; 50% moonbag riding free.`, { urgent: true, title: `Hunter 2x Hit: ${slot.symbol}`, clickUrl: slot.dexUrl });
        }

        const hitHardStop = !slot.moonbagActive && multiple <= 0.70;
        const hitMoonTrail = slot.moonbagActive && px <= slot.highestPrice * 0.65;
        const hitTarget = multiple >= slot.targetMultiple;
        const fadedOut = !slot.moonbagActive && heldDays >= slot.targetHoldDays && multiple < 1.15;

        if (hitHardStop || hitMoonTrail || hitTarget || fadedOut) {
          const exitVal = slot.qty * px;
          hunter.cashUsd += exitVal;
          const totalReturnPct = Number(((multiple - 1) * 100).toFixed(1));
          const pnlUsd = Number((exitVal - slot.costUsd).toFixed(2));
          const postMortem = hitTarget ? `Hit ${slot.targetMultiple}x target in ${heldDays.toFixed(1)}d.`
            : hitMoonTrail ? `Moonbag trailed out after peaking at ${(slot.highestPrice / slot.entryPrice).toFixed(1)}x.`
            : hitHardStop ? 'Stopped out at -30% — momentum faded.'
            : `Stalled after ${heldDays.toFixed(1)}d.`;

          hunter.closed.unshift({
            symbol: slot.symbol,
            chain: slot.chain,
            openedAt: slot.openedAt,
            closedAt: hunter.lastScan,
            predictedTarget: `${slot.targetMultiple}x in ${slot.targetHoldDays}d`,
            actualResult: `${multiple.toFixed(2)}x in ${heldDays.toFixed(1)}d`,
            pnlUsd,
            returnPct: totalReturnPct,
            postMortem,
          });
        } else {
          remaining.push(slot);
        }
      } catch {
        remaining.push(slot);
      }
    }
    hunter.slots = remaining;

    if (hunter.slots.length < hunter.maxSlots && hunter.cashUsd >= hunter.slotSizeUsd) {
      const [boostRes, headlines] = await Promise.all([
        fetch('https://api.dexscreener.com/token-boosts/top/v1').then(r => r.json()).catch(() => []),
        fetchHeadlines(),
      ]);

      const boosted = Array.isArray(boostRes) ? boostRes : [];
      const candidates = boosted.filter((b: any) => b.chainId === 'solana' && b.tokenAddress).slice(0, 10);

      let picked: any = null;
      let safetyBadges: string[] = [];

      for (const c of candidates) {
        if (hunter.slots.some(s => s.tokenAddress === c.tokenAddress)) continue;
        try {
          const pRes = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${c.tokenAddress}`);
          const pData: any = await pRes.json();
          const pair = pData?.pairs?.[0];
          if (!pair) continue;

          const liq = Number(pair?.liquidity?.usd || 0);
          const vol24 = Number(pair?.volume?.h24 || 0);
          const chg24 = Number(pair?.priceChange?.h24 || 0);
          const buys = Number(pair?.txns?.h24?.buys || 0);
          const sells = Number(pair?.txns?.h24?.sells || 0);
          const totalTxns = buys + sells;
          const ageHours = pair?.pairCreatedAt ? (Date.now() - pair.pairCreatedAt) / 3600000 : 99;

          // Wash-Trade & Liquidity Filters
          if (liq < hunter.minLiquidityUsd || ageHours < 2 || vol24 < 150000) continue;
          if (vol24 / liq > 50 || totalTxns < 50 || buys <= sells) continue;
          if (chg24 <= 15 || chg24 >= 300) continue;

          // Fail-Closed RugCheck Contract Audit
          const safety = await checkRugCheckSolana(c.tokenAddress);
          if (!safety.safe) continue;

          picked = pair;
          safetyBadges = safety.badges;
          break;
        } catch {}
      }

      if (picked) {
        const sym = String(picked.baseToken?.symbol || 'TOKEN').toUpperCase();
        const price = Number(picked.priceUsd || 0);
        const liqK = Math.round(Number(picked.liquidity?.usd || 0) / 1000);
        const volK = Math.round(Number(picked.volume?.h24 || 0) / 1000);
        const chg24 = Number(picked.priceChange?.h24 || 0).toFixed(0);
        let thesis = `Passed RugCheck on Solana with $${liqK}k liquidity, $${volK}k 24h volume (+${chg24}%), and organic buyer flow.`;

        if (env.AI) {
          try {
            const aiPrompt = `Aggressive crypto moonshot scout: Write a 2-sentence plain-English thesis (max 32 words) for a $${hunter.slotSizeUsd} paper bet on ${sym} (Solana). Liq $${liqK}k, 24h Vol $${volK}k, +${chg24}%. Headlines: ${headlines.slice(0, 4).join(' | ')}`;
            const aiRes: any = await env.AI.run('@cf/meta/llama-3.1-8b-instruct' as any, {
              messages: [{ role: 'user', content: aiPrompt }],
              max_tokens: 65,
            });
            const txt = String(aiRes?.response ?? aiRes?.choices?.[0]?.message?.content ?? '').trim();
            if (txt) thesis = txt;
          } catch {}
        }

        if (price > 0) {
          hunter.cashUsd -= hunter.slotSizeUsd;
          const newSlot: HunterSlot = {
            id: `${Date.now()}`,
            chain: picked.chainId,
            symbol: sym,
            tokenAddress: picked.baseToken?.address || '',
            pairAddress: picked.pairAddress,
            dexUrl: picked.url || `https://dexscreener.com/${picked.chainId}/${picked.pairAddress}`,
            entryPrice: price,
            currentPrice: price,
            highestPrice: price,
            costUsd: hunter.slotSizeUsd,
            qty: hunter.slotSizeUsd / price,
            moonbagActive: false,
            targetMultiple: 5,
            targetHoldDays: 3,
            safetyBadges,
            thesis,
            openedAt: hunter.lastScan,
          };
          hunter.slots.unshift(newSlot);
          hunter.lastSummary = `Picked ${sym} (RugCheck CLEAN) — ${thesis}`;
          await sendAlert(env, `[HUNTER $${hunter.slotSizeUsd}] ${sym} | Goal: 5x in 3d | ${thesis}`, { title: `Hunter Pitch: ${sym}`, clickUrl: newSlot.dexUrl });
        }
      } else {
        hunter.lastSummary = 'Scanned Solana movers — no tokens passed RugCheck + wash-trade filters.';
      }
    }

    // --- HUNTER QUIET SHADOW LAB (Hidden Solana Practice — Never Touches $100 Bank) ---
    const keepHShadows: HunterShadowBet[] = [];
    let hClosedShadow = false;
    for (const hs of hunter.shadowBets) {
      try {
        const res = await fetch(`https://api.dexscreener.com/latest/dex/pairs/${hs.chain}/${hs.pairAddress}`);
        const data: any = await res.json();
        const pair = data?.pair || data?.pairs?.[0];
        const px = Number(pair?.priceUsd || hs.currentPrice);
        hs.currentPrice = px;
        if (px > hs.highestPrice) hs.highestPrice = px;
        const pct = ((px - hs.entryPrice) / hs.entryPrice) * 100;
        const ageHrs = (Date.now() - new Date(hs.openedAt).getTime()) / 3600000;

        if (pct >= 25 || pct <= -18 || ageHrs >= 12) {
          const win = pct > 2;
          hunter.shadowHistory.unshift({
            time: hunter.lastScan,
            symbol: hs.symbol,
            side: 'MOONSHOT',
            strategy: hs.strategy,
            returnPct: Number(pct.toFixed(1)),
            win,
            note: pct >= 25 ? 'Hit +25% practice win!' : pct <= -18 ? 'Dropped -18% (fast stop)' : `12h exit (${pct >= 0 ? '+' : ''}${pct.toFixed(0)}%)`,
          });
          hClosedShadow = true;
        } else {
          keepHShadows.push(hs);
        }
      } catch {
        keepHShadows.push(hs);
      }
    }
    hunter.shadowBets = keepHShadows;

    // Live Solana Sightings & Open New Shadow Practice Bets (up to 5 active)
    try {
      const bRes = await fetch('https://api.dexscreener.com/token-boosts/top/v1').then(r => r.json()).catch(() => []);
      const bList = Array.isArray(bRes) ? bRes.filter((b: any) => b.chainId === 'solana' && b.tokenAddress).slice(0, 6) : [];
      const freshSightings: HunterSighting[] = [];
      for (const item of bList) {
        try {
          const pRes = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${item.tokenAddress}`);
          const pData: any = await pRes.json();
          const pair = pData?.pairs?.[0];
          if (!pair) continue;
          const sym = String(pair.baseToken?.symbol || 'SOL').toUpperCase();
          const px = Number(pair.priceUsd || 0);
          const liq = Number(pair?.liquidity?.usd || 0);
          const chg24 = Number(pair?.priceChange?.h24 || 0);
          const buys = Number(pair?.txns?.h24?.buys || 0);
          const sells = Number(pair?.txns?.h24?.sells || 0);
          const buyRatio = sells > 0 ? buys / sells : buys;
          const liqK = Math.round(liq / 1000);
          let status = liq < 25000 ? 'Low liquidity' : buys <= sells ? 'More sellers' : 'Practicing';
          freshSightings.push({ symbol: sym, price: px, chg24: Math.round(chg24), liqK, status });

          if (hunter.shadowBets.length < 5 && px > 0 && liq >= 25000 && buys > sells && !hunter.shadowBets.some(s => s.tokenAddress === item.tokenAddress)) {
            const strat = liq >= 100000 ? 'High-Liquidity Mover' : 'Early Momentum Mover';
            hunter.shadowBets.unshift({
              id: `hs_${Date.now()}_${sym}`,
              chain: 'solana',
              symbol: sym,
              tokenAddress: item.tokenAddress,
              pairAddress: pair.pairAddress,
              entryPrice: px,
              currentPrice: px,
              highestPrice: px,
              liqK,
              buyRatio: Number(buyRatio.toFixed(2)),
              strategy: strat,
              openedAt: hunter.lastScan,
            });
          }
        } catch {}
      }
      if (freshSightings.length) hunter.sightings = freshSightings.slice(0, 5);
    } catch {}

    hunter.shadowHistory = hunter.shadowHistory.slice(0, 60);
    if (hClosedShadow || (!hunter.learningCurve.length && hunter.shadowHistory.length)) {
      pushLearningPoint(hunter.learningCurve, hunter.shadowHistory);
    }
    if (hunter.shadowHistory.length >= 2) {
      const hiLiq = hunter.shadowHistory.filter(h => h.strategy === 'High-Liquidity Mover');
      const early = hunter.shadowHistory.filter(h => h.strategy === 'Early Momentum Mover');
      const ins: string[] = [];
      if (hiLiq.length) {
        const w = hiLiq.filter(h => h.win).length;
        ins.push(`Safer big-pool coins ($100k+): ${Math.round((w / hiLiq.length) * 100)}% wins (${w}/${hiLiq.length} practice bets).`);
      }
      if (early.length) {
        const w = early.filter(h => h.win).length;
        ins.push(`Smaller early movers ($25k-$100k): ${Math.round((w / early.length) * 100)}% wins (${w}/${early.length} practice bets).`);
      }
      if (ins.length) hunter.shadowInsights = ins;
    }

    hunter.closed = hunter.closed.slice(0, 40);
    await saveHunter(env, hunter);
    return hunter;
  } catch (err: any) {
    hunter.lastSummary = `Hunter error: ${String(err?.message || err).slice(0, 80)}`;
    await saveHunter(env, hunter);
    return hunter;
  }
}

// --- True 4-Hour Phone Backtester (Native Kraken OHLC) ---
async function runFourHourBacktest(env: Env, symbol: string, cfg: BotConfig): Promise<BacktestSummary> {
  const feeRate = Number(env.FEE_RATE || '0.0025');
  const slippage = 0.001;
  // Kraken returns up to 720 4-hour candles (~120 days) per call — fast & reliable
  const candles = await fetchOHLCV(symbol, 240);
  if (candles.length < 70) {
    return { symbol, timeframe: '4h', days: 0, ranAt: new Date().toISOString(), startUsd: 100, endUsd: 100, returnPct: 0, buyHoldPct: 0, trades: 0, winRatePct: 0, maxDrawdownPct: 0 };
  }

  let cash = 100, peak = 100, maxDd = 0, trades = 0, wins = 0;
  let pos: { entry: number; qty: number; cost: number; stop: number; high: number; entryIdx: number; partialTaken: boolean } | null = null;
  const maxHoldBars = cfg.maxHoldDays * 6;

  for (let i = 60; i < candles.length; i++) {
    const slice = candles.slice(i - 60, i + 1);
    const closes = slice.map(c => c[4]);
    const vols = slice.map(c => c[5]);
    const price = closes[closes.length - 1];
    const atr = calcATR(slice, 14);

    if (pos) {
      if (price > pos.high) pos.high = price;
      const gainPct = (price - pos.entry) / pos.entry;
      if (gainPct >= 0.06) pos.stop = Math.max(pos.stop, applyAntiStopHunt(pos.entry * 1.005, cfg.antiStopHunt));
      if (gainPct >= 0.10 && !pos.partialTaken) {
        const halfQty = pos.qty * 0.5;
        cash += halfQty * price * (1 - feeRate - slippage);
        pos.qty -= halfQty;
        pos.cost *= 0.5;
        pos.partialTaken = true;
        pos.stop = Math.max(pos.stop, applyAntiStopHunt(pos.entry * 1.01, cfg.antiStopHunt));
      }
      if (gainPct >= 0.10) pos.stop = Math.max(pos.stop, applyAntiStopHunt(pos.high - 1.5 * atr, cfg.antiStopHunt));
      if (price <= pos.stop || ((i - pos.entryIdx) >= maxHoldBars && gainPct < 0.01)) {
        const net = pos.qty * price * (1 - feeRate - slippage);
        if (net > pos.cost || pos.partialTaken) wins++;
        trades++;
        cash += net;
        pos = null;
      }
    } else {
      const ema20 = calcEMA(closes, 20);
      const ema50 = calcEMA(closes, 50);
      const rsi = calcRSI(closes, 14);
      const avgVol = vols.slice(-21, -1).reduce((a, b) => a + b, 0) / 20;
      const recentHigh = Math.max(...closes.slice(-13, -1));
      let score = 15;
      if (price > ema20 && ema20 > ema50) score += 25;
      if (price >= recentHigh * 0.995) score += 25;
      if (vols[vols.length - 1] > avgVol * 1.35) score += 20;
      if (rsi >= cfg.rsiMin && rsi <= cfg.rsiMax) score += 15;
      if (score >= cfg.scoreThreshold && cash >= 15) {
        const spend = cash * 0.98;
        const fill = price * (1 + slippage);
        cash -= spend;
        pos = { entry: fill, qty: (spend * (1 - feeRate)) / fill, cost: spend, stop: applyAntiStopHunt(fill - 2 * atr, cfg.antiStopHunt), high: fill, entryIdx: i, partialTaken: false };
      }
    }
    const eq = cash + (pos ? pos.qty * price : 0);
    if (eq > peak) peak = eq;
    maxDd = Math.max(maxDd, ((peak - eq) / peak) * 100);
  }

  const startPrice = candles[60][4];
  const finalPrice = candles[candles.length - 1][4];
  const endUsd = cash + (pos ? pos.qty * finalPrice : 0);
  const days = Math.round(((candles[candles.length - 1][0] - candles[60][0]) / 86400000));
  return {
    symbol,
    timeframe: '4h',
    days,
    ranAt: new Date().toISOString(),
    startUsd: 100,
    endUsd: Number(endUsd.toFixed(2)),
    returnPct: Number((((endUsd - 100) / 100) * 100).toFixed(1)),
    buyHoldPct: Number((((finalPrice - startPrice) / startPrice) * 100).toFixed(1)),
    trades,
    winRatePct: trades ? Number(((wins / trades) * 100).toFixed(1)) : 0,
    maxDrawdownPct: Number(maxDd.toFixed(1)),
  };
}

// --- Auth & UI Helpers ---
function isAuthorized(request: Request, env: Env): boolean {
  if (!env.DASHBOARD_PIN) return true;
  const url = new URL(request.url);
  if (url.searchParams.get('pin') === env.DASHBOARD_PIN) return true;
  const cookie = request.headers.get('Cookie') || '';
  return cookie.split(';').some(c => c.trim() === `sb_pin=${env.DASHBOARD_PIN}`);
}

function buildLearningChart(curve: number[], label: string): string {
  if (curve.length < 2) {
    const val = curve.length === 1 ? curve[0] : null;
    return `<div style="background:#050810;border:1px solid #1e293b;border-radius:12px;padding:10px 12px;margin:8px 0;font-size:12px;color:#94a3b8">
      <div style="display:flex;justify-content:space-between"><strong>${label}</strong><span>${val !== null ? val + '% win rate' : 'Collecting first bets...'}</span></div>
      <div style="margin-top:4px;font-size:11px">Chart draws automatically after 2+ practice bets finish.</div>
    </div>`;
  }
  const coords = curve.map((v, i) => `${((i / (curve.length - 1)) * 280).toFixed(1)},${(54 - (Math.max(0, Math.min(100, v)) / 100) * 46).toFixed(1)}`);
  const latest = curve[curve.length - 1];
  const first = curve[0];
  const diff = latest - first;
  const stroke = latest >= 50 ? '#39ff14' : diff > 0 ? '#f59e0b' : '#ef4444';
  const verdict = latest >= 55 ? 'Looking Good ↑' : diff > 5 ? 'Improving ↑' : diff < -5 ? 'Still Tuning ↓' : 'Steady →';
  return `<div style="background:#050810;border:1px solid #1e293b;border-radius:12px;padding:10px 12px;margin:8px 0">
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:4px">
      <strong>${label}</strong>
      <strong style="color:${stroke}">${latest}% wins • ${verdict}</strong>
    </div>
    <svg viewBox="0 0 280 60" style="width:100%;height:56px">
      <line x1="0" y1="31" x2="280" y2="31" stroke="#334155" stroke-dasharray="4 4" stroke-width="1"/>
      <polyline fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(' ')}"/>
    </svg>
    <div style="display:flex;justify-content:space-between;font-size:10px;color:#64748b"><span>Earlier</span><span>50% dashed line</span><span>Now (${latest}%)</span></div>
  </div>`;
}

function buildSparkline(points: Array<{ t: string; v: number }>): string {
  if (points.length < 2) return '';
  const vals = points.map(p => p.v);
  const min = Math.min(...vals) * 0.995;
  const max = Math.max(...vals) * 1.005;
  const range = Math.max(max - min, 0.01);
  const coords = vals.map((v, i) => `${((i / (vals.length - 1)) * 280).toFixed(1)},${(46 - ((v - min) / range) * 40).toFixed(1)}`);
  const stroke = vals[vals.length - 1] >= vals[0] ? '#39ff14' : '#ef4444';
  return `<svg viewBox="0 0 280 50" style="width:100%;height:48px;margin-top:6px"><polyline fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(' ')}"/></svg>`;
}

function renderLoginScreen(error = false): string {
  return `<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="apple-touch-icon" sizes="192x192" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" href="/icon.png">
<link rel="manifest" href="/manifest.json"><title>SwingBot</title>
<style>
  body { font-family:-apple-system,system-ui,sans-serif; background:#000; color:#f8fafc; margin:0; display:flex; align-items:center; justify-content:center; min-height:100vh; padding:20px; box-sizing:border-box; }
  .box { width:100%; max-width:320px; background:#0f172a; border:1px solid #1e293b; border-radius:22px; padding:28px 22px; text-align:center; }
  .logo { font-size:44px; font-weight:900; color:#39ff14; text-shadow:0 0 18px rgba(57,255,20,0.8); margin-bottom:6px; }
  input { width:100%; padding:14px; font-size:22px; letter-spacing:6px; text-align:center; border-radius:12px; border:1px solid #334155; background:#000; color:#fff; box-sizing:border-box; margin:16px 0; }
  button { width:100%; padding:14px; border:none; border-radius:12px; background:#39ff14; color:#000; font-size:16px; font-weight:800; cursor:pointer; }
</style></head><body>
<div class="box">
  <div class="logo">$</div>
  <h2 style="margin:0 0 6px">SwingBot v8</h2>
  <p style="color:#94a3b8;font-size:13px;margin:0">Enter Dashboard PIN</p>
  ${error ? '<p style="color:#f87171;font-size:13px">Incorrect PIN</p>' : ''}
  <form method="POST" action="/login">
    <input type="password" inputmode="numeric" name="pin" placeholder="••••" autofocus required />
    <button type="submit">Unlock</button>
  </form>
</div></body></html>`;
}

// --- 4-Tab Full-Screen PWA Dashboard (v6) ---
function renderDashboard(env: Env, core: CoreState, bear: BearState, hunter: HunterState, brain: BrainState, isPaper: boolean, livePrice: number | null): string {
  const pos = core.position;
  const bt = core.lastBacktest;
  const cfg = core.config;
  const kvBound = Boolean(env.BOT_KV);
  const currentEquity = core.cashUsd + (pos ? pos.qty * (livePrice || pos.entryPrice) : 0);
  const totalPnl = currentEquity - 100;

  // Paper-to-Live Readiness Stats
  const closedCore = core.history.filter(h => h.action === 'SELL' && h.pnlUsd !== undefined);
  const coreWins = closedCore.filter(h => (h.pnlUsd || 0) > 0).length;
  const coreWinRate = closedCore.length ? Math.round((coreWins / closedCore.length) * 100) : 0;

  // Bear Equity & Stats
  const bearSlotsVal = bear.slots.reduce((sum, s) => {
    const raw = (s.currentPrice - s.entryPrice) / s.entryPrice;
    const gain = s.side === 'SHORT' ? -raw : raw;
    return sum + Math.max(0, s.costUsd * (1 + gain));
  }, 0);
  const bearEquity = bear.cashUsd + bearSlotsVal;
  const bearWins = bear.closed.filter(c => c.pnlUsd > 0).length;
  const bearWinRate = bear.closed.length ? `${Math.round((bearWins / bear.closed.length) * 100)}%` : '—';
  const bearShadowWins = bear.shadowHistory.filter(h => h.win).length;
  const bearShadowWr = bear.shadowHistory.length ? Math.round((bearShadowWins / bear.shadowHistory.length) * 100) : 0;

  // Hunter Equity & Stats
  const hunterSlotsVal = hunter.slots.reduce((sum, s) => sum + s.qty * s.currentPrice, 0);
  const hunterEquity = hunter.cashUsd + hunterSlotsVal;
  const hunterWins = hunter.closed.filter(c => c.pnlUsd > 0).length;
  const hunterWinRate = hunter.closed.length ? `${Math.round((hunterWins / hunter.closed.length) * 100)}%` : '—';
  const hunterShadowWins = hunter.shadowHistory.filter(h => h.win).length;
  const hunterShadowWr = hunter.shadowHistory.length ? Math.round((hunterShadowWins / hunter.shadowHistory.length) * 100) : 0;

  // BTC Macro Strip
  let macroHtml = '';
  if (core.btcMacro) {
    const m = core.btcMacro;
    const barColor = m.bullish ? '#39ff14' : '#f59e0b';
    macroHtml = `<div style="background:#000;border:1px solid #1e293b;border-radius:12px;padding:10px 12px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px">
      <span>BTC Macro: <strong style="color:${barColor}">${m.bullish ? 'BULLISH' : 'CASH MODE'}</strong></span>
      <span class="muted">EMA Gap: ${m.distPct >= 0 ? '+' : ''}${m.distPct}%</span>
    </div>`;
  }

  // Active Core Trade + Live Refresh + Option C Hybrid Boost
  let tradeHtml = `<p class="muted" style="margin:4px 0 0">Sitting safely in cash — waiting for a ${cfg.scoreThreshold}+ score setup.</p>${macroHtml}`;
  if (pos) {
    const px = livePrice || pos.entryPrice;
    const targetPrice = pos.entryPrice * 1.10;
    const pctPos = Math.max(0, Math.min(100, ((px - pos.stopLoss) / Math.max(targetPrice - pos.stopLoss, 0.0001)) * 100));
    const pnlUsd = pos.qty * px - pos.costUsd;
    const pnlPct = ((px - pos.entryPrice) / pos.entryPrice) * 100;
    const color = pnlUsd >= 0 ? '#39ff14' : '#ef4444';
    const chaseLocked = pnlPct > 3.0;
    const boostRemaining = Math.max(0, cfg.maxBoostUsd - pos.boostedUsd);

    tradeHtml = `
      <div class="row"><span>Coin</span><strong>${pos.symbol} ${pos.isAPlus ? '<span class="chip ok">A+</span>' : ''} ${pos.partialTaken ? '<span class="chip ok">50% Runner</span>' : ''}</strong></div>
      <div class="row"><span>Entry → Live</span><span><strong>$${pos.entryPrice.toFixed(2)} → <span id="live-px">$${px.toFixed(2)}</span></strong> <button onclick="refreshLivePrice()" style="background:#1e293b;border:none;color:#60a5fa;border-radius:6px;padding:2px 7px;font-size:11px;margin-left:4px;cursor:pointer">↻</button></span></div>
      <div class="row"><span>Unrealized PnL</span><strong id="live-pnl" style="color:${color}">${pnlUsd >= 0 ? '+' : ''}$${pnlUsd.toFixed(2)} (${pnlPct >= 0 ? '+' : ''}${pnlPct.toFixed(1)}%)</strong></div>
      <div style="margin:14px 0 6px">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;margin-bottom:5px">
          <span>Stop $${pos.stopLoss.toFixed(2)}</span><span>Now</span><span>+10% ($${targetPrice.toFixed(2)})</span>
        </div>
        <div style="position:relative;height:10px;border-radius:99px;background:linear-gradient(90deg,#ef4444 0%,#f59e0b 45%,#39ff14 100%)">
          <div id="gauge-dot" style="position:absolute;top:-4px;left:calc(${pctPos.toFixed(1)}% - 9px);width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid #000"></div>
        </div>
      </div>

      <div style="background:#000;border:1px solid #1e293b;border-radius:12px;padding:12px;margin-top:12px">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
          <strong>Option C: Boost This Bid</strong>
          <span class="muted">Reserve: $${core.boostReserveUsd.toFixed(2)}</span>
        </div>
        ${chaseLocked ? `<p class="muted" style="margin:0;color:#f59e0b">Anti-Chase Lock active (+${pnlPct.toFixed(1)}% above entry).</p>`
          : boostRemaining <= 0 ? `<p class="muted" style="margin:0">Max boost cap ($${cfg.maxBoostUsd}) reached.</p>`
          : core.boostReserveUsd >= 25 ? `
            <div class="grid3">
              <button class="btn btn-neon" style="margin-top:4px;padding:9px" onclick="boostTrade(25)">+$25</button>
              <button class="btn btn-neon" style="margin-top:4px;padding:9px" onclick="boostTrade(50)">+$50</button>
              <button class="btn btn-scan" style="margin-top:4px;padding:9px" onclick="boostTrade(100)">+$100</button>
            </div>
          ` : `
            <p class="muted" style="margin:0 0 6px">Reserve low. Deposit on Kraken, then tap Sync:</p>
            <button class="btn btn-scan" style="margin-top:4px;padding:10px" onclick="apiAction('/api/sync-reserve')">Sync Exchange Balance & Refill</button>
          `}
      </div>

      <button class="btn btn-warn" onclick="apiAction('/api/close-now', 'Close entire Core position immediately?')">Emergency Close Position</button>
    `;
  }

  const alertChannels = [
    env.NTFY_TOPIC ? 'ntfy' : null,
    env.TWILIO_ACCOUNT_SID ? 'SMS' : null,
  ].filter(Boolean).join(', ') || 'None set';

  return `<!DOCTYPE html><html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#000000">
<link rel="apple-touch-icon" sizes="192x192" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" href="/icon.png">
<link rel="manifest" href="/manifest.json">
<title>SwingBot</title>
<style>
  :root { --bg:#050810; --card:#101827; --border:#1f2c42; --text:#f8fafc; --muted:#94a3b8; --blue:#3b82f6; --neon:#39ff14; --red:#ef4444; --amber:#f59e0b; --purple:#8b5cf6; }
  * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  body { font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif; background:var(--bg); color:var(--text); margin:0; padding:calc(54px + env(safe-area-inset-top)) 14px calc(92px + env(safe-area-inset-bottom)); font-variant-numeric:tabular-nums; }
  .topbar { position:fixed; top:0; left:0; right:0; background:rgba(5,8,16,0.92); backdrop-filter:blur(10px); border-bottom:1px solid var(--border); padding:calc(10px + env(safe-area-inset-top)) 16px 10px; display:flex; justify-content:space-between; align-items:center; font-size:12px; z-index:40; }
  .card { background:var(--card); border:1px solid var(--border); border-radius:18px; padding:16px; margin-bottom:14px; }
  .hero { background:linear-gradient(145deg,#0d1f18 0%,#101827 72%); border-color:#1c3d2a; }
  .hero-hunter { background:linear-gradient(145deg,#251042 0%,#101827 72%); border-color:#3b2063; }
  .hero-bear { background:linear-gradient(145deg,#331116 0%,#101827 72%); border-color:#5c1d24; }
  .badge { display:inline-block; padding:4px 10px; border-radius:99px; font-size:11px; font-weight:700; }
  .paper { background:#1d4ed8; } .live { background:#059669; } .paused { background:#dc2626; } .purple { background:#7c3aed; }
  .chip { display:inline-block; padding:2px 8px; border-radius:99px; font-size:11px; background:#050810; border:1px solid #334155; color:#cbd5e1; margin:2px 4px 2px 0; }
  .chip.ok { border-color:#22c55e; color:#4ade80; } .chip.warn { border-color:#dc2626; color:#f87171; }
  .btn { width:100%; padding:12px; border:none; border-radius:12px; font-size:14px; font-weight:700; color:#fff; margin-top:8px; cursor:pointer; }
  .btn-neon { background:#22c55e; color:#000; } .btn-kill { background:var(--red); } .btn-run { background:#10b981; } .btn-scan { background:var(--blue); } .btn-sec { background:#334155; } .btn-warn { background:#d97706; } .btn-purple { background:var(--purple); }
  .row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid rgba(51,65,85,0.5); font-size:14px; }
  .row:last-child { border-bottom:none; }
  .log-row { padding:8px 0 8px 10px; border-bottom:1px solid rgba(51,65,85,0.4); border-left:3px solid #475569; margin-bottom:4px; display:flex; justify-content:space-between; font-size:13px; }
  .log-win { border-left-color:#39ff14; } .log-loss { border-left-color:#ef4444; } .log-veto { border-left-color:#a855f7; }
  .muted { color:var(--muted); font-size:12px; }
  .grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .grid3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px; }
  input, select { width:100%; padding:10px; border-radius:10px; border:1px solid #334155; background:#050810; color:#fff; font-size:14px; margin-top:4px; }
  label { display:block; font-size:12px; color:var(--muted); margin-top:10px; }
  .tab-pane { display:none; } .tab-pane.active { display:block; }
  .nav { position:fixed; bottom:0; left:0; right:0; background:rgba(5,8,16,0.96); backdrop-filter:blur(12px); border-top:1px solid var(--border); display:grid; grid-template-columns:repeat(5,1fr); padding:8px 4px calc(8px + env(safe-area-inset-bottom)); z-index:50; }
  .nav button { background:none; border:none; color:var(--muted); font-size:11px; font-weight:600; padding:6px 0; display:flex; flex-direction:column; align-items:center; gap:3px; cursor:pointer; }
  .nav button.active { color:var(--neon); }
  .bar-bg { height:7px; background:#050810; border-radius:99px; overflow:hidden; margin:6px 0; }
  .bar-fill { height:100%; border-radius:99px; }
  #toast { position:fixed; top:calc(56px + env(safe-area-inset-top)); left:50%; transform:translateX(-50%); background:#101827; border:1px solid var(--neon); color:#fff; padding:9px 18px; border-radius:99px; font-size:13px; font-weight:600; display:none; z-index:100; }
</style></head><body>

<!-- COMBINED TOP BAR -->
<div class="topbar">
  <span><strong style="color:#39ff14">$</strong> <strong>SwingBot v8</strong></span>
  <span class="muted">Core <strong style="color:#fff">$${currentEquity.toFixed(0)}</strong> • Bear <strong style="color:#fb7185">$${bearEquity.toFixed(0)}</strong> • Hunter <strong style="color:#c084fc">$${hunterEquity.toFixed(0)}</strong></span>
</div>
<div id="toast"></div>

${!kvBound ? `<div class="card" style="border-color:#f59e0b;background:#291d07;font-size:12px;color:#fde68a"><strong>Setup Note:</strong> Memory (<code>BOT_KV</code>) is not bound yet. In Cloudflare → Settings → Bindings, add a KV Namespace named <code>BOT_KV</code> so your trades persist.</div>` : ''}

<!-- TAB 1: CORE BOT -->
<div id="tab-core" class="tab-pane active">
  <div class="card hero">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="muted" style="text-transform:uppercase;letter-spacing:0.8px;font-weight:700">Core Swing Equity</span>
      <span class="badge ${core.paused || core.circuitBreakerTripped ? 'paused' : isPaper ? 'paper' : 'live'}">
        ${core.paused || core.circuitBreakerTripped ? 'PAUSED' : isPaper ? 'PAPER MODE' : 'LIVE MODE'}
      </span>
    </div>
    <div style="font-size:36px;font-weight:800;margin:6px 0 2px">$${currentEquity.toFixed(2)}</div>
    <div style="font-size:13px;font-weight:600;color:${totalPnl >= 0 ? '#39ff14' : '#f87171'}">
      ${totalPnl >= 0 ? '+' : ''}$${totalPnl.toFixed(2)} (${totalPnl >= 0 ? '+' : ''}${totalPnl.toFixed(1)}%) all-time
    </div>
    ${buildSparkline(core.equityCurve)}
    <div class="row" style="margin-top:6px"><span>Paper-to-Live Readiness</span><span class="muted">${closedCore.length}/20 trades • ${coreWinRate}% win</span></div>
    <div class="row"><span>Base Cash / Boost Reserve</span><strong>$${core.cashUsd.toFixed(2)} / $${core.boostReserveUsd.toFixed(2)}</strong></div>
    <div class="row"><span>AI News Filter</span><span class="muted" style="text-align:right;max-width:64%">${core.lastNewsCheck}</span></div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">Active Core Trade</h3>
    ${tradeHtml}
  </div>

  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
      <h3 style="margin:0">Bot Brain (What I Learned)</h3>
      <span class="chip ok">${brain.totalSamples} studied</span>
    </div>
    <p class="muted" style="margin:0 0 8px">Active Weights (Bull): Trend ${brain.weights.BULL.uptrend} • Breakout ${brain.weights.BULL.breakout} • Vol ${brain.weights.BULL.volume} • RSI ${brain.weights.BULL.rsi}</p>
    ${brain.insights.slice(0, 4).map(ins => `<div style="font-size:13px;padding:6px 0;border-bottom:1px solid rgba(51,65,85,0.4);color:#e2e8f0">• ${ins}</div>`).join('')}
    <div class="grid" style="margin-top:8px">
      <button class="btn btn-neon" onclick="apiAction('/api/brain-train')">Study 110d History</button>
      <button class="btn btn-sec" onclick="apiAction('/api/brain-reset', 'Reset learned weights and journal?')">Reset Brain</button>
    </div>
  </div>

  <div class="card">
    <div class="grid">
      <button class="btn btn-scan" onclick="apiAction('/api/run-now')">Scan Core Now</button>
      <button class="btn btn-sec" onclick="apiAction('/api/test-alert')">Test Alert</button>
    </div>
    <button class="btn ${core.paused || core.circuitBreakerTripped ? 'btn-run' : 'btn-kill'}" onclick="apiAction('/api/toggle')">
      ${core.paused || core.circuitBreakerTripped ? 'Resume Core Bot' : 'Kill Switch (Pause Core)'}
    </button>
  </div>
</div>

<!-- TAB 2: BEAR DOWN-MARKET LAB (SHORTS & BOUNCES) -->
<div id="tab-bear" class="tab-pane">
  <div class="card hero-bear">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="muted" style="text-transform:uppercase;letter-spacing:0.8px;font-weight:700">Bear Down-Market Bot</span>
      <span class="badge paused">SHORTS & BOUNCES</span>
    </div>
    <div style="font-size:34px;font-weight:800;margin:6px 0 2px">$${bearEquity.toFixed(2)}</div>
    <div class="row"><span>Bank Bets / Cash</span><strong>${bear.slots.length}/${bear.maxSlots} • $${bear.cashUsd.toFixed(2)}</strong></div>
    <div class="row"><span>Bank Track Record</span><strong>${bear.closed.length} closed (${bearWinRate} win)</strong></div>
    <div class="row"><span>Hidden Practice Lab</span><strong>${bear.shadowHistory.length} graded (${bearShadowWr}% win)</strong></div>
    ${buildLearningChart(bear.learningCurve, 'Learning Curve (Practice Win Rate)')}
    <p class="muted" style="margin:6px 0 0">${bear.lastSummary}</p>
    <div class="grid">
      <button class="btn btn-warn" onclick="apiAction('/api/bear-scan')">Practice Now</button>
      <button class="btn btn-sec" onclick="apiAction('/api/bear-reset', 'Reset Bear paper bank to $100?')">Reset Bank $100</button>
    </div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">What Bear Sees Live</h3>
    ${bear.sightings.map(s => `
      <div class="row">
        <span><strong>${s.symbol}</strong> <span class="muted">$${s.price.toFixed(2)} • RSI ${s.rsi}</span></span>
        <span class="chip ${s.signal.startsWith('SHORT') ? 'warn' : s.signal.startsWith('BOUNCE') ? 'ok' : ''}">${s.signal}</span>
      </div>
    `).join('') || '<p class="muted">Tap Practice Now for instant live readings.</p>'}
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">Active Paper Bank Bets (${bear.slots.length})</h3>
    ${bear.slots.map(s => {
      const raw = ((s.currentPrice - s.entryPrice) / s.entryPrice) * 100;
      const pct = s.side === 'SHORT' ? -raw : raw;
      const col = pct >= 0 ? '#39ff14' : '#f87171';
      return `
      <div style="padding:10px 0;border-bottom:1px solid rgba(51,65,85,0.6)">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${s.symbol.replace('/USDT','')} <span class="chip ${s.side === 'SHORT' ? 'warn' : 'ok'}">${s.side}</span></strong>
          <strong style="color:${col}">${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%</strong>
        </div>
        <p class="muted" style="margin:4px 0">${s.reason} • Entry $${s.entryPrice.toFixed(2)} → Now $${s.currentPrice.toFixed(2)}</p>
        <div style="text-align:right"><button onclick="closeBearSlot('${s.id}')" style="background:#334155;border:none;color:#fff;border-radius:6px;padding:4px 8px;font-size:11px;cursor:pointer">Close Bet</button></div>
      </div>`;
    }).join('') || '<p class="muted">No active bank bets yet — waiting for a high-trust setup.</p>'}
  </div>

  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
      <h3 style="margin:0">Hidden Practice Bets (${bear.shadowBets.length})</h3>
      <span class="chip">No Bank Risk</span>
    </div>
    ${bear.shadowBets.map(sb => {
      const raw = ((sb.currentPrice - sb.entryPrice) / sb.entryPrice) * 100;
      const pct = sb.side === 'SHORT' ? -raw : raw;
      const col = pct >= 0 ? '#39ff14' : '#f87171';
      return `
      <div class="row">
        <span><strong>${sb.symbol.replace('/USDT','')}</strong> <span class="chip ${sb.side === 'SHORT' ? 'warn' : 'ok'}">${sb.side}</span><br><span class="muted">${sb.reason}</span></span>
        <strong style="color:${col}">${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%</strong>
      </div>`;
    }).join('') || '<p class="muted">Opens hidden practice bets automatically every 15 min.</p>'}
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">What Bear Learned & Recent Wins/Losses</h3>
    ${bear.insights.map(i => `<div style="font-size:13px;padding:5px 0;border-bottom:1px solid rgba(51,65,85,0.4);color:#e2e8f0">• ${i}</div>`).join('')}
    <div style="margin-top:8px">
    ${bear.shadowHistory.slice(0, 10).map(h => `
      <div class="log-row ${h.win ? 'log-win' : 'log-loss'}">
        <span><strong>${h.side} ${h.symbol}</strong><br><span class="muted">${h.note}</span></span>
        <strong style="color:${h.win ? '#39ff14' : '#f87171'}">${h.returnPct >= 0 ? '+' : ''}${h.returnPct}%</strong>
      </div>
    `).join('') || '<p class="muted">Finished practice wins & losses appear here.</p>'}
    </div>
  </div>
</div>

<!-- TAB 2: HUNTER MOONSHOT LAB -->
<div id="tab-hunter" class="tab-pane">
  <div class="card hero-hunter">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="muted" style="text-transform:uppercase;letter-spacing:0.8px;font-weight:700">Hunter Moonshot Lab</span>
      <span class="badge purple">PAPER ($${hunter.slotSizeUsd}×${hunter.maxSlots})</span>
    </div>
    <div style="font-size:34px;font-weight:800;margin:6px 0 2px">$${hunterEquity.toFixed(2)}</div>
    <div class="row"><span>Active Slots / Cash</span><strong>${hunter.slots.length}/${hunter.maxSlots} • $${hunter.cashUsd.toFixed(2)}</strong></div>
    <div class="row"><span>Audition Track Record</span><strong>${hunter.closed.length} closed (${hunterWinRate} win)</strong></div>
    <div class="row"><span>Hidden Practice Lab</span><strong>${hunter.shadowHistory.length} graded (${hunterShadowWr}% win)</strong></div>
    ${buildLearningChart(hunter.learningCurve, 'Hunter Learning Curve (Practice Win Rate)')}
    <p class="muted" style="margin:6px 0 0">${hunter.lastSummary}</p>
    <div class="grid">
      <button class="btn btn-purple" onclick="apiAction('/api/hunter-scan')">Practice & Scan Now</button>
      <button class="btn btn-sec" onclick="apiAction('/api/hunter-reset', 'Reset Hunter paper bankroll back to $100?')">Reset Paper $100</button>
    </div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">Active Thesis Cards (${hunter.slots.length})</h3>
    ${hunter.slots.map(s => {
      const mult = s.currentPrice / s.entryPrice;
      const pct = (mult - 1) * 100;
      const col = pct >= 0 ? '#39ff14' : '#f87171';
      return `
      <div style="padding:10px 0;border-bottom:1px solid rgba(51,65,85,0.6)">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${s.symbol} ${s.moonbagActive ? '<span class="chip ok">HOUSE MONEY</span>' : ''}</strong>
          <strong style="color:${col}">${mult.toFixed(2)}x (${pct >= 0 ? '+' : ''}${pct.toFixed(0)}%)</strong>
        </div>
        <div style="margin:4px 0">${(s.safetyBadges || []).map(b => `<span class="chip ok">${b}</span>`).join('')}</div>
        <p style="font-size:13px;margin:6px 0;color:#e2e8f0;line-height:1.4">${s.thesis}</p>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="muted">Goal: ${s.targetMultiple}x in ${s.targetHoldDays}d</span>
          <span>
            <a href="${s.dexUrl}" target="_blank" style="color:#a78bfa;font-size:12px;font-weight:700;text-decoration:none;margin-right:10px">Chart ↗</a>
            <button onclick="closeHunterSlot('${s.id}')" style="background:#334155;border:none;color:#fff;border-radius:6px;padding:4px 8px;font-size:11px;cursor:pointer">Close Slot</button>
          </span>
        </div>
      </div>`;
    }).join('') || '<p class="muted">No active paper moonshots — tap Scan Solana Now.</p>'}
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">What Hunter Sees Live (Solana)</h3>
    ${hunter.sightings.map(s => `
      <div class="row">
        <span><strong>${s.symbol}</strong> <span class="muted">Liq $${s.liqK}k • 24h ${s.chg24 >= 0 ? '+' : ''}${s.chg24}%</span></span>
        <span class="chip ${s.status === 'Practicing' ? 'ok' : ''}">${s.status}</span>
      </div>
    `).join('') || '<p class="muted">Tap Practice & Scan Now for fresh Solana movers.</p>'}
  </div>

  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
      <h3 style="margin:0">Hidden Practice Bets (${hunter.shadowBets.length})</h3>
      <span class="chip">No Bank Risk</span>
    </div>
    ${hunter.shadowBets.map(hs => {
      const pct = ((hs.currentPrice - hs.entryPrice) / hs.entryPrice) * 100;
      const col = pct >= 0 ? '#39ff14' : '#f87171';
      return `
      <div class="row">
        <span><strong>${hs.symbol}</strong> <span class="muted">($${hs.liqK}k liq)</span><br><span class="muted">${hs.strategy}</span></span>
        <strong style="color:${col}">${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%</strong>
      </div>`;
    }).join('') || '<p class="muted">Quietly tests Solana coins every 15 min without risking your $100.</p>'}
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">Hunter Practice Lessons & Wins/Losses</h3>
    ${hunter.shadowInsights.map(i => `<div style="font-size:13px;padding:5px 0;border-bottom:1px solid rgba(51,65,85,0.4);color:#e2e8f0">• ${i}</div>`).join('')}
    <div style="margin-top:8px">
    ${hunter.shadowHistory.slice(0, 8).map(h => `
      <div class="log-row ${h.win ? 'log-win' : 'log-loss'}">
        <span><strong>${h.symbol}</strong> <span class="muted">(${h.strategy})</span><br><span class="muted">${h.note}</span></span>
        <strong style="color:${h.win ? '#39ff14' : '#f87171'}">${h.returnPct >= 0 ? '+' : ''}${h.returnPct}%</strong>
      </div>
    `).join('') || '<p class="muted">Graded Solana practice bets show up here.</p>'}
    </div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 8px">Predicted vs. Landed Scorecard</h3>
    ${hunter.closed.slice(0, 10).map(c => `
      <div class="log-row ${c.pnlUsd >= 0 ? 'log-win' : 'log-loss'}">
        <span style="max-width:74%">
          <strong>${c.symbol}</strong><br>
          <span class="muted">Predicted: ${c.predictedTarget} → Landed: ${c.actualResult}</span><br>
          <span class="muted">${c.postMortem}</span>
        </span>
        <strong style="color:${c.pnlUsd >= 0 ? '#39ff14' : '#f87171'}">${c.pnlUsd >= 0 ? '+' : ''}$${c.pnlUsd}</strong>
      </div>
    `).join('') || '<p class="muted">Completed Hunter paper trades grade themselves here.</p>'}
  </div>
</div>

<!-- TAB 3: MARKET & 4H BACKTESTER -->
<div id="tab-market" class="tab-pane">
  <div class="card">
    <h3 style="margin:0 0 10px">Core 4H Watchlist Scan</h3>
    ${Object.entries(core.lastScan).map(([sym, d]) => {
      const pct = Math.max(0, Math.min(100, d.score));
      const barColor = d.score >= cfg.aPlusThreshold ? '#39ff14' : d.score >= cfg.scoreThreshold ? '#3b82f6' : '#475569';
      return `
      <div style="padding:10px 0;border-bottom:1px solid rgba(51,65,85,0.6)">
        <div style="display:flex;justify-content:space-between"><strong>${sym} <span class="muted">$${d.price.toFixed(2)}</span></strong><strong style="color:${barColor}">${d.score}/100</strong></div>
        <div class="bar-bg"><div class="bar-fill" style="width:${pct}%;background:${barColor}"></div></div>
        <div>${d.reasons.map(r => `<span class="chip ${r.includes('High Funding') || r.includes('Wide Spread') ? 'warn' : r.includes('Breakout') || r.includes('RS +') ? 'ok' : ''}">${r}</span>`).join('')}</div>
      </div>`;
    }).join('') || '<p class="muted">Tap Scan Core Now on Core tab to populate scores.</p>'}
  </div>

  <div class="card">
    <h3 style="margin:0 0 6px">True 4-Hour Backtester ($100 Sim)</h3>
    <select id="bt-sym">${cfg.watchlist.map(s => `<option value="${s}">${s}</option>`).join('')}</select>
    <div class="grid">
      <button class="btn btn-scan" onclick="runBacktest(false)">Test Selected</button>
      <button class="btn btn-neon" onclick="runBacktest(true)">Test All Top 4</button>
    </div>
    ${core.multiBacktest.length ? `
      <div style="margin-top:12px">
        ${core.multiBacktest.map(b => `
          <div class="row">
            <span><strong>${b.symbol}</strong> <span class="muted">(${b.days}d • ${b.trades}t • ${b.winRatePct}%w)</span></span>
            <strong style="color:${b.returnPct >= 0 ? '#39ff14' : '#f87171'}">$${b.endUsd} (${b.returnPct >= 0 ? '+' : ''}${b.returnPct}%)</strong>
          </div>
        `).join('')}
      </div>
    ` : bt ? `
      <div style="margin-top:12px">
        <div class="row"><span>${bt.symbol} (${bt.days}d • 4H)</span><strong>$${bt.endUsd} (${bt.returnPct >= 0 ? '+' : ''}${bt.returnPct}%)</strong></div>
        <div class="row"><span>Buy & Hold</span><strong>${bt.buyHoldPct >= 0 ? '+' : ''}${bt.buyHoldPct}%</strong></div>
        <div class="row"><span>Trades / Win Rate</span><strong>${bt.trades} (${bt.winRatePct}%)</strong></div>
        <div class="row"><span>Max Drawdown</span><strong>-${bt.maxDrawdownPct}%</strong></div>
      </div>` : ''}
  </div>
</div>

<!-- TAB 4: SETTINGS, HEALTH & LOGS -->
<div id="tab-settings" class="tab-pane">
  <div class="card">
    <h3 style="margin:0 0 8px">System Health</h3>
    <div class="row"><span>Cloudflare KV Memory</span><strong style="color:${kvBound ? '#39ff14' : '#f59e0b'}">${kvBound ? 'Connected' : 'Not Bound'}</strong></div>
    <div class="row"><span>Last Auto Check (15m)</span><span class="muted">${core.lastRun.slice(0, 16).replace('T', ' ')} UTC</span></div>
    <div class="row"><span>Alert Channels</span><strong>${alertChannels}</strong></div>
  </div>

  <div class="card">
    <h3 style="margin:0 0 6px">Core & Hunter Settings</h3>
    <label>Core Watchlist<input id="cfg-watch" value="${cfg.watchlist.join(',')}" /></label>
    <div class="grid">
      <label>Min Score<input id="cfg-score" type="number" value="${cfg.scoreThreshold}" /></label>
      <label>A+ Alert Score<input id="cfg-aplus" type="number" value="${cfg.aPlusThreshold}" /></label>
    </div>
    <div class="grid">
      <label>Max Boost Cap ($)<input id="cfg-maxboost" type="number" value="${cfg.maxBoostUsd}" /></label>
      <label>Boost Reserve ($)<input id="cfg-reserve" type="number" value="${core.boostReserveUsd.toFixed(0)}" /></label>
    </div>
    <div class="grid">
      <label>Hunter Slot Size
        <select id="cfg-hslot">
          <option value="20" ${hunter.slotSizeUsd === 20 ? 'selected' : ''}>$20 × 5 slots</option>
          <option value="10" ${hunter.slotSizeUsd === 10 ? 'selected' : ''}>$10 × 10 slots</option>
        </select>
      </label>
      <label>Hunter Min Liquidity
        <select id="cfg-hliq">
          <option value="50000" ${hunter.minLiquidityUsd === 50000 ? 'selected' : ''}>$50k (Balanced)</option>
          <option value="100000" ${hunter.minLiquidityUsd === 100000 ? 'selected' : ''}>$100k (Safer)</option>
        </select>
      </label>
    </div>
    <div class="grid">
      <label>Hunter Lab Status
        <select id="cfg-henabled">
          <option value="true" ${hunter.enabled ? 'selected' : ''}>Running</option>
          <option value="false" ${!hunter.enabled ? 'selected' : ''}>Paused</option>
        </select>
      </label>
      <label>Sunday Heartbeat Ping
        <select id="cfg-hb">
          <option value="true" ${cfg.weeklyHeartbeat ? 'selected' : ''}>On</option>
          <option value="false" ${!cfg.weeklyHeartbeat ? 'selected' : ''}>Off</option>
        </select>
      </label>
    </div>
    <button class="btn btn-neon" onclick="saveSettings()">Save All Settings</button>
  </div>

  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h3 style="margin:0">Core Trade Log</h3>
      <a href="/export.csv" style="color:#60a5fa;font-size:12px;font-weight:700;text-decoration:none">Download Tax CSV</a>
    </div>
    ${core.history.slice(0, 14).map(h => {
      const cls = h.action === 'VETO' ? 'log-veto' : h.pnlUsd !== undefined ? (h.pnlUsd >= 0 ? 'log-win' : 'log-loss') : '';
      return `
      <div class="log-row ${cls}">
        <span><strong>${h.action} ${h.symbol}</strong><br><span class="muted">${h.note}</span></span>
        <span style="text-align:right">$${h.price.toFixed(2)}${h.pnlUsd !== undefined ? `<br><span style="color:${h.pnlUsd >= 0 ? '#39ff14' : '#f87171'}">${h.pnlUsd >= 0 ? '+' : ''}$${h.pnlUsd}</span>` : ''}</span>
      </div>`;
    }).join('') || '<p class="muted">No trades logged yet.</p>'}
  </div>
</div>

<!-- 5-TAB BOTTOM NAV -->
<div class="nav">
  <button id="nav-core" class="active" onclick="switchTab('core')"><span>📊</span>Core</button>
  <button id="nav-bear" onclick="switchTab('bear')"><span>🐻</span>Bear</button>
  <button id="nav-hunter" onclick="switchTab('hunter')"><span>🚀</span>Hunter</button>
  <button id="nav-market" onclick="switchTab('market')"><span>🔍</span>Market</button>
  <button id="nav-settings" onclick="switchTab('settings')"><span>⚙️</span>Settings</button>
</div>

<script>
function showToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.style.display = 'block'; setTimeout(() => t.style.display = 'none', 3000); }
function switchTab(name) {
  ['core','bear','hunter','market','settings'].forEach(t => {
    document.getElementById('tab-' + t).classList.toggle('active', t === name);
    document.getElementById('nav-' + t).classList.toggle('active', t === name);
  });
  localStorage.setItem('sb6_tab', name);
}
const saved = localStorage.getItem('sb6_tab');
if (saved && ['core','bear','hunter','market','settings'].includes(saved)) switchTab(saved);

async function apiAction(path, confirmMsg) {
  if (confirmMsg && !confirm(confirmMsg)) return;
  showToast('Working...');
  const res = await fetch(path, { method: 'POST' });
  const data = await res.json();
  showToast(data.message || 'Done!');
  setTimeout(() => location.reload(), 650);
}

async function refreshLivePrice() {
  showToast('Refreshing price...');
  const res = await fetch('/api/live-price');
  const data = await res.json();
  if (data.price) {
    document.getElementById('live-px').textContent = '$' + data.price.toFixed(2);
    const el = document.getElementById('live-pnl');
    el.textContent = (data.pnlUsd >= 0 ? '+' : '') + '$' + data.pnlUsd.toFixed(2) + ' (' + (data.pnlPct >= 0 ? '+' : '') + data.pnlPct.toFixed(1) + '%)';
    el.style.color = data.pnlUsd >= 0 ? '#39ff14' : '#ef4444';
    showToast('Updated!');
  }
}

async function boostTrade(amountUsd) {
  if (!confirm('Add $' + amountUsd + ' from Boost Reserve and resize 24/7 stop-loss?')) return;
  showToast('Boosting...');
  const res = await fetch('/api/boost', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amountUsd }) });
  const data = await res.json();
  showToast(data.message || 'Done!');
  setTimeout(() => location.reload(), 700);
}

async function closeBearSlot(id) {
  if (!confirm('Close this Bear paper bet at current price?')) return;
  showToast('Closing bet...');
  const res = await fetch('/api/bear-close', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
  const data = await res.json();
  showToast(data.message || 'Closed!');
  setTimeout(() => location.reload(), 650);
}

async function closeHunterSlot(id) {
  if (!confirm('Close this paper moonshot slot at current market price?')) return;
  showToast('Closing slot...');
  const res = await fetch('/api/hunter-close', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
  const data = await res.json();
  showToast(data.message || 'Closed!');
  setTimeout(() => location.reload(), 650);
}

async function runBacktest(all) {
  showToast(all ? 'Testing top 4 coins (~6s)...' : 'Running 4H backtest...');
  const res = await fetch('/api/backtest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ all, symbol: document.getElementById('bt-sym').value }),
  });
  const data = await res.json();
  showToast(data.message || 'Done!');
  setTimeout(() => location.reload(), 650);
}

async function saveSettings() {
  showToast('Saving...');
  const slotSize = Number(document.getElementById('cfg-hslot').value);
  const res = await fetch('/api/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      watchlist: document.getElementById('cfg-watch').value.split(',').map(s => s.trim().toUpperCase()).filter(Boolean),
      scoreThreshold: Number(document.getElementById('cfg-score').value),
      aPlusThreshold: Number(document.getElementById('cfg-aplus').value),
      maxBoostUsd: Number(document.getElementById('cfg-maxboost').value),
      boostReserveUsd: Number(document.getElementById('cfg-reserve').value),
      weeklyHeartbeat: document.getElementById('cfg-hb').value === 'true',
      hunterEnabled: document.getElementById('cfg-henabled').value === 'true',
      hunterSlotSize: slotSize,
      hunterMaxSlots: slotSize === 10 ? 10 : 5,
      hunterMinLiq: Number(document.getElementById('cfg-hliq').value),
    }),
  });
  const data = await res.json();
  showToast(data.message || 'Saved!');
  setTimeout(() => location.reload(), 650);
}
</script></body></html>`;
}

function serveIconPng(): Response {
  const bin = atob(ICON_PNG_B64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}

export default {
  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    const now = new Date();
    const runCoreNow = now.getUTCMinutes() < 15 && now.getUTCHours() % 4 === 0;
    const tasks: Array<Promise<any>> = [runBearCycle(env), runHunterCycle(env)];
    if (runCoreNow) tasks.push(runCoreCycle(env));
    ctx.waitUntil(Promise.all(tasks));
  },

  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      const url = new URL(request.url);
      const isPaper = env.PAPER_MODE !== 'false';

      // Public Home Screen Icon PNGs (Neon Dollar Sign on Pure Black — works on iOS & Android)
      if (url.pathname === '/icon.png' || url.pathname === '/apple-touch-icon.png') {
        return serveIconPng();
      }

      if (url.pathname === '/manifest.json') {
        return new Response(
          JSON.stringify({
            name: 'SwingBot v8',
            short_name: 'SwingBot',
            start_url: '/',
            display: 'standalone',
            background_color: '#000000',
            theme_color: '#000000',
            icons: [
              { src: '/icon.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
            ],
          }),
          { headers: { 'Content-Type': 'application/manifest+json' } }
        );
      }

      if (request.method === 'POST' && url.pathname === '/login') {
        const form = await request.formData();
        const entered = String(form.get('pin') || '').trim();
        if (!env.DASHBOARD_PIN || entered === env.DASHBOARD_PIN) {
          return new Response(null, {
            status: 303,
            headers: { Location: '/', 'Set-Cookie': `sb_pin=${entered}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000` },
          });
        }
        return new Response(renderLoginScreen(true), { status: 401, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }

      if (!isAuthorized(request, env)) {
        if (url.pathname.startsWith('/api/')) return Response.json({ error: 'Unauthorized' }, { status: 401 });
        return new Response(renderLoginScreen(false), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }

      if (url.pathname === '/export.csv') {
        const core = await loadCore(env);
        const rows = ['Date_UTC,Action,Symbol,Quantity,Price_USD,Fee_USD,Realized_PnL_USD,Note'];
        for (const h of core.history) {
          if (['BUY', 'BOOST', 'PARTIAL', 'SELL'].includes(h.action)) {
            rows.push([h.time, h.action, h.symbol, h.qty ?? '', h.price, h.feeUsd ?? '', h.pnlUsd ?? '', `"${h.note.replace(/"/g, '""')}"`].join(','));
          }
        }
        return new Response(rows.join('\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="swingbot-trades-tax.csv"' } });
      }

      if (url.pathname === '/api/live-price') {
        const core = await loadCore(env);
        if (!core.position) return Response.json({ price: null });
        const t = await fetchTickerWithSpread(core.position.symbol);
        const pnlUsd = core.position.qty * t.last - core.position.costUsd;
        const pnlPct = ((t.last - core.position.entryPrice) / core.position.entryPrice) * 100;
        return Response.json({ price: t.last, pnlUsd, pnlPct });
      }

      if (request.method === 'POST' && url.pathname === '/api/toggle') {
        const core = await loadCore(env);
        core.paused = !core.paused;
        core.circuitBreakerTripped = false;
        await saveCore(env, core);
        return Response.json({ message: core.paused ? 'Core paused' : 'Core resumed' });
      }

      if (request.method === 'POST' && url.pathname === '/api/run-now') {
        await runCoreCycle(env, url.origin);
        return Response.json({ message: 'Core 4H scan complete!' });
      }

      if (request.method === 'POST' && url.pathname === '/api/brain-train') {
        const core = await loadCore(env);
        const res = await runBrainHistoryStudy(env, core.config);
        return Response.json({ message: `Studied ${res.studied} historical setups!` });
      }

      if (request.method === 'POST' && url.pathname === '/api/brain-reset') {
        await saveBrain(env, structuredClone(DEFAULT_BRAIN));
        return Response.json({ message: 'Bot Brain reset to defaults!' });
      }

      if (request.method === 'POST' && url.pathname === '/api/bear-scan') {
        await runBearCycle(env);
        return Response.json({ message: 'Bear live practice scan complete!' });
      }

      if (request.method === 'POST' && url.pathname === '/api/bear-reset') {
        const fresh = structuredClone(DEFAULT_BEAR);
        await saveBear(env, fresh);
        return Response.json({ message: 'Bear bank reset to $100!' });
      }

      if (request.method === 'POST' && url.pathname === '/api/bear-close') {
        const body: any = await request.json();
        const bear = await loadBear(env);
        const idx = bear.slots.findIndex(s => s.id === body.id);
        if (idx >= 0) {
          const slot = bear.slots[idx];
          const raw = (slot.currentPrice - slot.entryPrice) / slot.entryPrice;
          const gain = slot.side === 'SHORT' ? -raw : raw;
          const exitVal = Math.max(0, slot.costUsd * (1 + gain));
          const pnlUsd = Number((exitVal - slot.costUsd).toFixed(2));
          bear.cashUsd += exitVal;
          bear.slots.splice(idx, 1);
          bear.closed.unshift({
            symbol: slot.symbol.replace('/USDT', ''),
            side: slot.side,
            strategy: slot.strategy,
            openedAt: slot.openedAt,
            closedAt: new Date().toISOString(),
            pnlUsd,
            returnPct: Number((gain * 100).toFixed(1)),
            note: 'Closed manually from phone.',
          });
          await saveBear(env, bear);
          return Response.json({ message: `Closed ${slot.symbol.replace('/USDT','')} (${pnlUsd >= 0 ? '+' : ''}$${pnlUsd})` });
        }
        return Response.json({ message: 'Bet not found' });
      }

      if (request.method === 'POST' && url.pathname === '/api/hunter-scan') {
        await runHunterCycle(env);
        return Response.json({ message: 'Hunter Solana practice scan complete!' });
      }

      if (request.method === 'POST' && url.pathname === '/api/hunter-reset') {
        const fresh = structuredClone(DEFAULT_HUNTER);
        await saveHunter(env, fresh);
        return Response.json({ message: 'Hunter paper lab reset to $100!' });
      }

      if (request.method === 'POST' && url.pathname === '/api/hunter-close') {
        const body: any = await request.json();
        const hunter = await loadHunter(env);
        const idx = hunter.slots.findIndex(s => s.id === body.id);
        if (idx >= 0) {
          const slot = hunter.slots[idx];
          const exitVal = slot.qty * slot.currentPrice;
          const mult = slot.currentPrice / slot.entryPrice;
          const pnlUsd = Number((exitVal - slot.costUsd).toFixed(2));
          hunter.cashUsd += exitVal;
          hunter.slots.splice(idx, 1);
          hunter.closed.unshift({
            symbol: slot.symbol,
            chain: slot.chain,
            openedAt: slot.openedAt,
            closedAt: new Date().toISOString(),
            predictedTarget: `${slot.targetMultiple}x in ${slot.targetHoldDays}d`,
            actualResult: `${mult.toFixed(2)}x (manual)`,
            pnlUsd,
            returnPct: Number(((mult - 1) * 100).toFixed(1)),
            postMortem: 'Manually closed from phone app.',
          });
          await saveHunter(env, hunter);
          return Response.json({ message: `Closed ${slot.symbol} (${pnlUsd >= 0 ? '+' : ''}$${pnlUsd})` });
        }
        return Response.json({ message: 'Slot not found' });
      }

      if (request.method === 'POST' && url.pathname === '/api/test-alert') {
        const channels = await sendAlert(env, 'Test alert from SwingBot v8!', { urgent: true, clickUrl: url.origin });
        return Response.json({ message: channels.length ? `Sent via ${channels.join(', ')}` : 'No alert secrets set' });
      }

      if (request.method === 'POST' && url.pathname === '/api/boost') {
        const body: any = await request.json();
        const amount = Math.max(10, Number(body.amountUsd || 25));
        const core = await loadCore(env);
        if (!core.position) return Response.json({ message: 'No active trade to boost' });

        const pos = core.position;
        const feeRate = Number(env.FEE_RATE || '0.0025');
        const ticker = await fetchTickerWithSpread(pos.symbol);
        const livePx = ticker.last;

        if ((livePx - pos.entryPrice) / pos.entryPrice > 0.03) return Response.json({ message: 'Anti-Chase Lock: > +3% above entry' });
        if (pos.boostedUsd + amount > core.config.maxBoostUsd) return Response.json({ message: `Max boost cap ($${core.config.maxBoostUsd}) reached` });
        if (core.boostReserveUsd < amount) return Response.json({ message: 'Reserve too low — tap Sync first' });

        const feeUsd = Number((amount * feeRate).toFixed(3));
        const addQty = (amount - feeUsd) / livePx;
        if (!isPaper) await placeMarketOrder(env, pos.symbol, 'buy', addQty);

        const totalQty = pos.qty + addQty;
        pos.entryPrice = (pos.entryPrice * pos.qty + livePx * addQty) / totalQty;
        pos.qty = totalQty;
        pos.costUsd += amount;
        pos.boostedUsd += amount;
        core.boostReserveUsd -= amount;
        pos.stopLossOrderId = await syncExchangeStopLoss(env, isPaper, pos, pos.stopLoss);

        core.history.unshift({ time: new Date().toISOString(), action: 'BOOST', symbol: pos.symbol, qty: addQty, price: livePx, feeUsd, note: `Boosted +$${amount}; 24/7 stop resized` });
        await saveCore(env, core);
        await sendAlert(env, `BOOSTED ${pos.symbol} +$${amount} @ $${livePx.toFixed(2)} | Stop resized`);
        return Response.json({ message: `Boosted +$${amount} & resized stop!` });
      }

      if (request.method === 'POST' && url.pathname === '/api/sync-reserve') {
        const core = await loadCore(env);
        if (!isPaper) {
          const freeUsd = await fetchLiveFreeUsd(env);
          core.boostReserveUsd = Math.max(0, Number((freeUsd - core.cashUsd).toFixed(2)));
        } else {
          core.boostReserveUsd += 100;
        }
        await saveCore(env, core);
        return Response.json({ message: `Reserve synced: $${core.boostReserveUsd.toFixed(2)}` });
      }

      if (request.method === 'POST' && url.pathname === '/api/close-now') {
        const core = await loadCore(env);
        if (core.position) {
          const pos = core.position;
          const feeRate = Number(env.FEE_RATE || '0.0025');
          const ticker = await fetchTickerWithSpread(pos.symbol);
          const exitPrice = ticker.last;
          if (!isPaper) {
            if (pos.stopLossOrderId) await krakenPrivate(env, 'CancelOrder', { txid: pos.stopLossOrderId }).catch(() => {});
            await placeMarketOrder(env, pos.symbol, 'sell', pos.qty);
          }
          const gross = pos.qty * exitPrice;
          const feeUsd = Number((gross * feeRate).toFixed(3));
          const net = gross - feeUsd;
          const pnlUsd = Number((net - pos.costUsd).toFixed(2));
          core.cashUsd += net;
          core.position = null;
          core.history.unshift({ time: new Date().toISOString(), action: 'SELL', symbol: pos.symbol, qty: pos.qty, price: exitPrice, feeUsd, pnlUsd, note: 'Manual Emergency Close' });
          recordEquity(core, core.cashUsd);
          await saveCore(env, core);
          return Response.json({ message: `Closed ${pos.symbol} (${pnlUsd >= 0 ? '+' : ''}$${pnlUsd})` });
        }
        return Response.json({ message: 'No open position' });
      }

      if (request.method === 'POST' && url.pathname === '/api/backtest') {
        const body: any = await request.json();
        const core = await loadCore(env);
        if (body.all) {
          const results: BacktestSummary[] = [];
          for (const sym of core.config.watchlist.slice(0, 4)) {
            results.push(await runFourHourBacktest(env, sym, core.config));
          }
          results.sort((a, b) => b.returnPct - a.returnPct);
          core.multiBacktest = results;
          core.lastBacktest = results[0] || null;
          await saveCore(env, core);
          return Response.json({ message: `Tested ${results.length} coins! Best: ${results[0]?.symbol}` });
        } else {
          const res = await runFourHourBacktest(env, String(body.symbol || 'BTC/USDT'), core.config);
          core.lastBacktest = res;
          core.multiBacktest = [];
          await saveCore(env, core);
          return Response.json({ message: `Done: $${res.endUsd} (${res.returnPct}%)` });
        }
      }

      if (request.method === 'POST' && url.pathname === '/api/settings') {
        const body: any = await request.json();
        const [core, hunter] = await Promise.all([loadCore(env), loadHunter(env)]);
        core.config = {
          ...core.config,
          watchlist: Array.isArray(body.watchlist) && body.watchlist.length ? body.watchlist.slice(0, 10) : core.config.watchlist,
          scoreThreshold: Math.min(95, Math.max(40, Number(body.scoreThreshold || 65))),
          aPlusThreshold: Math.min(98, Math.max(70, Number(body.aPlusThreshold || 85))),
          maxBoostUsd: Math.max(25, Number(body.maxBoostUsd || 100)),
          weeklyHeartbeat: Boolean(body.weeklyHeartbeat),
        };
        if (Number.isFinite(Number(body.boostReserveUsd))) core.boostReserveUsd = Math.max(0, Number(body.boostReserveUsd));

        hunter.enabled = Boolean(body.hunterEnabled);
        hunter.slotSizeUsd = Number(body.hunterSlotSize || 20);
        hunter.maxSlots = Number(body.hunterMaxSlots || 5);
        hunter.minLiquidityUsd = Number(body.hunterMinLiq || 50000);

        await Promise.all([saveCore(env, core), saveHunter(env, hunter)]);
        return Response.json({ message: 'All settings saved!' });
      }

      const [core, bear, hunter, brain] = await Promise.all([loadCore(env), loadBear(env), loadHunter(env), loadBrain(env)]);
      let livePrice: number | null = null;
      if (core.position) {
        try {
          livePrice = (await fetchTickerWithSpread(core.position.symbol)).last;
        } catch {
          livePrice = null;
        }
      }
      return new Response(renderDashboard(env, core, bear, hunter, brain, isPaper, livePrice), {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    } catch (err: any) {
      return new Response(`<html><body style="background:#000;color:#f87171;font-family:sans-serif;padding:24px"><h2>SwingBot Error</h2><p>${String(err?.message || err)}</p></body></html>`, {
        status: 500,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
  },
};
